
from career_data import CAREERS


def normalize(skill):
    return skill.strip().casefold()


def analyze_skills(user_skills, target_role):
    if target_role not in CAREERS:
        raise ValueError("Invalid career role")

    required_skills = CAREERS[target_role]["skills"]

    normalized_user_skills = {
        normalize(skill) for skill in user_skills
    }

    matched_skills = [
        skill for skill in required_skills
        if normalize(skill) in normalized_user_skills
    ]

    missing_skills = [
        skill for skill in required_skills
        if normalize(skill) not in normalized_user_skills
    ]

    match_percentage = round(
        len(matched_skills) / len(required_skills) * 100,
        2
    )

    return {
        "career": target_role,
        "description": CAREERS[target_role]["description"],
        "match_percentage": match_percentage,
        "total_required_skills": len(required_skills),
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }


def recommend_careers(user_skills):
    recommendations = []

    for career in CAREERS:
        result = analyze_skills(user_skills, career)
        recommendations.append(result)

    recommendations.sort(
        key=lambda item: item["match_percentage"],
        reverse=True
    )

    return recommendations[:3]
