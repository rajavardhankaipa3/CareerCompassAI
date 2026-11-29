# 🧭 CareerCompass AI

### Discover Your Career. Bridge Your Skill Gaps. Build Your Future.

CareerCompass AI is an AI-powered career development platform that helps students and fresh graduates discover suitable technology career paths, identify skill gaps, and generate personalized learning roadmaps.

Developed for the **Build Your Career AI Hackathon 2026**.

## 🌐 Live Demo

- **Live Application:** https://career-compass-ai-dun.vercel.app/
- **Backend API:** https://careercompassai-b5m1.onrender.com/
- **API Documentation:** https://careercompassai-b5m1.onrender.com/docs
- **GitHub Repository:** https://github.com/rajavardhankaipa3/CareerCompassAI
## 🎥 Project Demonstration Video

Watch the live working demonstration of CareerCompass AI, showcasing student assessment, career recommendations, skill gap analysis, AI-powered learning roadmaps, project recommendations and progress tracking.

[▶ Watch Demo Video on Google Drive](https://drive.google.com/file/d/1dBof5NhihQ7o3nDPqrS1V7R3HEiz3RHk/view)

## 🎯 Problem Statement

Students and fresh graduates often face challenges such as:

- Uncertainty about suitable career paths.
- Limited awareness of industry-relevant technical skills.
- Difficulty identifying skill gaps.
- Lack of structured learning roadmaps.
- Confusion about practical projects and interview preparation.

CareerCompass AI addresses these challenges through a unified, personalized career guidance platform.

## 💡 Proposed Solution

CareerCompass AI combines a structured skill-matching engine with generative AI to transform student assessments into actionable career development plans.

The platform analyzes students' existing skills, career interests, educational background, experience level and available learning time to generate personalized recommendations.

## ✨ Key Features

### Student Skill Assessment

Collects educational background, technical skills, career interests, experience level and learning preferences.

### Career Recommendation Engine

Recommends the top three career paths based on technical skill coverage.

### Skill Gap Analysis

Identifies matched skills, missing skills and career readiness based on skill coverage.

### AI-Powered Learning Roadmap

Generates personalized weekly learning plans with:

- Learning topics
- Practical activities
- Estimated study hours
- Weekly milestones
- Priority skills

### Career Analytics Dashboard

Displays skill match percentages, career recommendations, skill gaps and learning progress through interactive visualizations.

### Project Recommendations

Suggests practical projects aligned with the student's selected career and learning requirements.

### Interview Preparation

Provides personalized interview preparation guidance.

### Learning Progress Tracking

Allows students to mark weekly milestones as completed and stores progress in browser LocalStorage.

## 💼 Supported Career Paths

| No. | Career Path |
|---|---|
| 1 | Frontend Developer |
| 2 | Backend Developer |
| 3 | Full Stack Developer |
| 4 | Software Developer |
| 5 | Data Analyst |
| 6 | Data Scientist |
| 7 | AI/ML Engineer |
| 8 | Cloud Engineer |
| 9 | DevOps Engineer |
| 10 | Cybersecurity Analyst |

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI |
| Generative AI | Groq API |
| AI Model | OpenAI GPT-OSS-120B |
| Data Visualization | Recharts |
| Icons | Lucide React |
| API Communication | Axios |
| Routing | React Router |
| Data Persistence | Browser LocalStorage |
| Version Control | Git, GitHub |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

## 🏗️ System Architecture

```text
Student
   |
   v
React Frontend (Vercel)
   |
   | REST API
   v
FastAPI Backend (Render)
   |
   +-- Career Recommendation Engine
   |
   +-- Skill Gap Analysis Engine
   |
   +-- Groq AI Integration
   |
   v
Personalized Career Plan
   |
   v
Career Analytics Dashboard
   |
   v
Browser LocalStorage
```

## ⚙️ Application Workflow

1. Student opens the CareerCompass AI platform.
2. Student completes the skill assessment.
3. Backend compares existing skills with career requirements.
4. Recommendation engine identifies suitable career paths.
5. Skill gap engine identifies missing technical skills.
6. Groq AI generates a personalized learning plan.
7. Dashboard displays career insights, projects and interview guidance.
8. Student tracks learning progress by completing weekly milestones.

## 📊 Skill Matching Methodology

The recommendation engine calculates skill coverage using the following formula:

```text
Skill Match (%) = (Matched Skills / Required Skills) × 100
```

Career paths are ranked based on their skill coverage scores.

The score represents coverage of predefined technical skills. It does not represent the probability of receiving a job offer.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Backend welcome endpoint |
| GET | /api/health | Application health check |
| GET | /api/careers | Retrieve available career paths |
| POST | /api/recommend | Generate career recommendations |
| POST | /api/skill-gap | Analyze technical skill gaps |
| POST | /api/roadmap | Generate personalized AI career plan |

## 📂 Project Structure

```text
CareerCompassAI/
├── backend/
│   ├── main.py
│   ├── career_data.py
│   ├── skill_engine.py
│   ├── ai_service.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   ├── package-lock.json
│   └── vercel.json
├── .gitignore
└── README.md
```

## 🚀 Local Installation

### Clone Repository

```bash
git clone https://github.com/rajavardhankaipa3/CareerCompassAI.git
cd CareerCompassAI
```

### Backend Setup

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create a private `.env` file:

```env
GROQ_API_KEY=
GROQ_MODEL=openai/gpt-oss-120b
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:4173
```

Add your own Groq API key to the private `.env` file.

Start the backend:

```bash
python -m uvicorn main:app --reload --port 8000
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:5173

## ☁️ Deployment

### Backend

- Platform: Render
- Runtime: Python 3.11
- Framework: FastAPI
- Environment variables configured on the hosting platform

### Frontend

- Platform: Vercel
- Framework: React with Vite
- REST API integration with the deployed Render backend

## 🔐 Security and Privacy

- API keys are stored in backend environment variables.
- Private environment files are excluded from Git.
- Cross-origin requests are configured for authorized frontend origins.
- Assessment results and learning progress are stored locally in the browser.
- Assessment information is processed by the external AI service during roadmap generation.

## 🌟 Innovation

CareerCompass AI combines deterministic skill matching with generative AI to provide structured and personalized career guidance.

Instead of providing only generic career advice, the platform converts identified skill gaps into weekly learning milestones, practical projects and interview preparation activities.

## 📈 Expected Impact

- Helps students explore suitable technology careers.
- Improves awareness of required technical skills.
- Encourages structured, self-paced learning.
- Supports practical project-based development.
- Helps fresh graduates prepare for technical interviews.

## ⚠️ Current Limitations

- Skill assessment is based on self-reported information.
- Career requirements are predefined rather than dynamically sourced from job listings.
- AI-generated recommendations may vary.
- User authentication and cloud-based progress synchronization are not implemented.
- Free backend hosting may experience cold-start delays.
- Roadmap generation depends on Groq API availability and usage limits.

## 🔮 Future Enhancements

- User authentication and database integration
- AI-powered resume analysis
- Technical skill verification through assessments
- Real-time job market analysis
- AI mock interviews
- Personalized course recommendations
- Cross-device progress synchronization
- Multilingual career guidance

## 👨‍💻 Developer

**Kaipa Venkata Raja Vardhan Reddy**

B.Tech — Computer Science and Engineering

GitHub: https://github.com/rajavardhankaipa3

## 🙏 Acknowledgements

- Build Your Career AI Hackathon 2026
- Groq
- OpenAI
- React
- FastAPI
- Render
- Vercel

---

**CareerCompass AI — Turning Career Uncertainty into Actionable Learning Plans.**