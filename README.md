\# CareerCompass AI



\### Discover Your Career. Bridge Your Skill Gaps. Build Your Future.



CareerCompass AI is an AI-powered career development platform designed to help students and fresh graduates identify suitable technology career paths, assess their technical skills, discover skill gaps, and generate personalized learning roadmaps.



Built for the \*\*Build Your Career AI Hackathon 2026\*\*.



\## Problem Statement



Many students struggle to identify suitable career paths, understand industry skill requirements, and create structured learning plans. CareerCompass AI addresses these challenges by combining skill-based career recommendations with generative AI.



\## Key Features



\- \*\*Student Assessment:\*\* Collects education, interests, technical skills, experience level, and learning preferences.

\- \*\*Career Recommendations:\*\* Identifies suitable career paths based on existing skills.

\- \*\*Skill Gap Analysis:\*\* Identifies matched and missing skills for a selected career.

\- \*\*AI Learning Roadmap:\*\* Generates personalized weekly learning plans using Groq AI.

\- \*\*Career Analytics Dashboard:\*\* Visualizes skill coverage and learning progress.

\- \*\*Project Recommendations:\*\* Suggests practical projects to develop relevant technical skills.

\- \*\*Interview Preparation:\*\* Provides personalized interview preparation guidance.

\- \*\*Progress Tracking:\*\* Allows students to mark weekly milestones as completed.

\- \*\*Responsive Interface:\*\* Supports desktop and mobile screen layouts.



\## Supported Career Paths



\- Frontend Developer

\- Backend Developer

\- Full Stack Developer

\- Software Developer

\- Data Analyst

\- Data Scientist

\- AI/ML Engineer

\- Cloud Engineer

\- DevOps Engineer

\- Cybersecurity Analyst



\## Technology Stack



| Layer | Technology |

|---|---|

| Frontend | React, Vite, JavaScript |

| Backend | Python, FastAPI |

| AI Integration | Groq API |

| AI Model | OpenAI GPT-OSS-120B via Groq |

| Visualization | Recharts |

| Icons | Lucide React |

| API Communication | Axios, REST APIs |

| Navigation | React Router |

| Data Persistence | Browser LocalStorage |

| Version Control | Git and GitHub |



\## System Architecture



Student → React Frontend → FastAPI Backend → Career Recommendation and Skill Analysis Engine → Groq AI → Personalized Career Dashboard



\## How It Works



1\. The student completes a skill assessment.

2\. The recommendation engine compares existing skills against career requirements.

3\. The skill gap engine identifies matched and missing skills.

4\. Groq AI generates a personalized learning roadmap, projects, and interview guidance.

5\. The dashboard presents the results and tracks learning progress.



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/health | Backend health check |

| GET | /api/careers | Available career paths |

| POST | /api/recommend | Career recommendations |

| POST | /api/skill-gap | Skill gap analysis |

| POST | /api/roadmap | AI-powered career roadmap |



\## Local Installation



\### Backend Setup



```bash

cd backend

python -m venv venv

```



Activate the virtual environment on Windows:



```powershell

.\\venv\\Scripts\\Activate.ps1

```



Install dependencies:



```bash

pip install -r requirements.txt

```



Create a `.env` file inside the backend directory:



```env

GROQ\_API\_KEY=your\_groq\_api\_key

GROQ\_MODEL=openai/gpt-oss-120b

ALLOWED\_ORIGINS=http://localhost:5173,http://localhost:4173

```



Start the backend:



```bash

python -m uvicorn main:app --reload --port 8000

```



API documentation: http://localhost:8000/docs



\### Frontend Setup



Open a separate terminal:



```bash

cd frontend

npm install

```



Create a `.env` file inside the frontend directory:



```env

VITE\_API\_URL=http://127.0.0.1:8000/api

```



Start the frontend:



```bash

npm run dev

```



Application: http://localhost:5173



\## Production Build



```bash

npm run build

npm run preview

```



\## Deployment



\- Backend: Render (planned)

\- Frontend: Vercel (planned)



Live application and API links will be added after successful deployment.



\## Security and Privacy



\- API keys are managed through backend environment variables.

\- Sensitive environment files are excluded from version control.

\- Assessment results and learning progress are stored locally in the browser.

\- Student assessment information is processed by the AI service during roadmap generation.



\## Current Limitations



\- Skill assessments are based on self-reported skills.

\- Career match percentages represent skill coverage, not employment probability.

\- AI-generated recommendations may vary.

\- User authentication and cloud-based progress synchronization are not implemented.

\- AI roadmap generation requires an active Groq API connection.



\## Future Enhancements



\- User authentication and database integration

\- Resume analysis

\- Technical skill verification through quizzes

\- Job market integration

\- AI mock interviews

\- Personalized course recommendations

\- Cross-device learning progress synchronization



\## Author



\*\*Kaipa Venkata Raja Vardhan Reddy\*\*



B.Tech — Computer Science and Engineering



\## Acknowledgements



\- Build Your Career AI Hackathon 2026

\- Groq

\- React

\- FastAPI

\- Recharts



\---



\*\*CareerCompass AI — Turning career uncertainty into actionable learning plans.\*\*

