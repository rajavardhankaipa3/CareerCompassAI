import os
import traceback

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List

from career_data import CAREERS
from skill_engine import analyze_skills, recommend_careers
from ai_service import generate_career_plan


app = FastAPI(
    title="CareerCompass AI",
    description="AI-Powered Career Development Platform",
    version="1.0.0"
)


allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://localhost:4173"
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class StudentProfile(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    education: str
    interests: List[str] = Field(default_factory=list)
    skills: List[str] = Field(default_factory=list)
    experience_level: str = "Beginner"
    target_role: str = "Not sure"
    hours_per_week: int = Field(default=10, ge=1, le=80)
    duration_weeks: int = Field(default=12, ge=1, le=52)


@app.get("/")
def home():
    return {
        "message": "Welcome to CareerCompass AI",
        "status": "running"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "CareerCompass AI Backend"
    }


@app.get("/api/careers")
def get_careers():
    return [
        {
            "title": career,
            "description": details["description"],
            "skills": details["skills"]
        }
        for career, details in CAREERS.items()
    ]


@app.post("/api/recommend")
def get_recommendations(profile: StudentProfile):
    return {
        "student": profile.name,
        "recommendations": recommend_careers(profile.skills)
    }


@app.post("/api/skill-gap")
def get_skill_gap(profile: StudentProfile):
    try:
        result = analyze_skills(
            profile.skills,
            profile.target_role
        )

        return {
            "student": profile.name,
            "analysis": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@app.post("/api/roadmap")
def create_roadmap(profile: StudentProfile):

    recommendations = recommend_careers(profile.skills)

    target_role = profile.target_role

    if target_role == "Not sure":
        target_role = recommendations[0]["career"]

    if target_role not in CAREERS:
        raise HTTPException(
            status_code=400,
            detail="Invalid career role"
        )

    if profile.duration_weeks > 16:
        raise HTTPException(
            status_code=400,
            detail="Please select a roadmap of 1 to 16 weeks"
        )

    analysis = analyze_skills(
        profile.skills,
        target_role
    )

    try:
        ai_plan = generate_career_plan(
            profile,
            analysis,
            recommendations
        )

        return {
            "student": profile.name,
            "target_role": target_role,
            "hours_per_week": profile.hours_per_week,
            "duration_weeks": profile.duration_weeks,
            "skill_analysis": analysis,
            "recommendations": recommendations,
            "ai_plan": ai_plan
        }

    except Exception as error:
        print("Error type:", type(error).__name__)
        print("Error message:", str(error))
        traceback.print_exc()

        raise HTTPException(
            status_code=502,
            detail=(
                "Unable to generate AI roadmap. "
                "Check backend configuration or try again."
            )
        )
