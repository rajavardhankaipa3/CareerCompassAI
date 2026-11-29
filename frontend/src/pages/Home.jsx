
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Target,
  BrainCircuit,
  Route,
  TrendingUp,
  Code2,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Career Discovery",
    description:
      "Discover technology career paths that align with your existing skills.",
  },
  {
    icon: BrainCircuit,
    title: "Intelligent Skill Analysis",
    description:
      "Identify your strengths and missing skills with personalized AI insights.",
  },
  {
    icon: Route,
    title: "Personalized Roadmaps",
    description:
      "Get a weekly learning plan tailored to your goals and available study time.",
  },
  {
    icon: Code2,
    title: "Practical Projects",
    description:
      "Build relevant portfolio projects and develop job-ready technical skills.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={16} />
            AI-Powered Career Development
          </div>

          <h1>
            Your Future.
            <br />
            Your Skills.
            <br />
            <span className="gradient-text">
              Your Roadmap.
            </span>
          </h1>

          <p>
            Discover the right career, identify your
            skill gaps and build a personalized
            learning roadmap powered by artificial
            intelligence.
          </p>

          <div className="hero-actions">
            <Link
              to="/assessment"
              className="primary-btn"
            >
              Start My Career Journey
              <ArrowRight size={19} />
            </Link>

            <a href="#features" className="secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="hero-benefits">
            <span>
              <CheckCircle2 size={16} />
              Personalized
            </span>
            <span>
              <CheckCircle2 size={16} />
              AI-Powered
            </span>
            <span>
              <CheckCircle2 size={16} />
              Student Focused
            </span>
          </div>
        </div>

        <div className="hero-preview">
          <div className="preview-heading">
            <TrendingUp size={23} />
            Career Readiness
          </div>

          <small>Illustrative student assessment</small>

          <div className="preview-role">
            Full Stack Developer
          </div>

          <div className="preview-score">70%</div>
          <p>Skill coverage</p>

          <div className="progress-track">
            <div style={{ width: "70%" }} />
          </div>

          <div className="preview-stats">
            <div>
              <strong>7</strong>
              <small>Matched Skills</small>
            </div>

            <div>
              <strong>3</strong>
              <small>Skill Gaps</small>
            </div>

            <div>
              <strong>12</strong>
              <small>Weeks</small>
            </div>
          </div>

          <div className="ai-preview">
            <Sparkles size={22} />
            <div>
              <strong>Personalized AI Insights</strong>
              <p>
                Learn the right skills in the right
                order.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div>
          <strong>10+</strong>
          <span>Career Paths</span>
        </div>

        <div>
          <strong>AI</strong>
          <span>Personalized Insights</span>
        </div>

        <div>
          <strong>1–16</strong>
          <span>Week Roadmaps</span>
        </div>

        <div>
          <strong>24/7</strong>
          <span>Self-Paced Learning</span>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <div className="eyebrow">
            Everything You Need
          </div>

          <h2>Build your career with confidence</h2>

          <p>
            Turn career uncertainty into an actionable
            learning plan.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className="feature-card"
                key={feature.title}
              >
                <div className="feature-icon">
                  <Icon size={28} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to build your future?</h2>

        <p>
          Take your skill assessment and discover
          your personalized career roadmap.
        </p>

        <Link
          to="/assessment"
          className="primary-btn"
        >
          Get Started Now
          <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="footer">
        <strong>CareerCompass AI</strong>
        <p>
          Built for the Build Your Career AI Hackathon
          2026.
        </p>
        <small>Powered by React, FastAPI and Groq AI.</small>
      </footer>
    </main>
  );
}
