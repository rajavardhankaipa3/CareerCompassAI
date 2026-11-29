
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Target,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  CalendarDays,
  Clock,
  Code2,
  BookOpen,
  Briefcase,
  ArrowRight,
  RefreshCw,
  Trophy,
  GraduationCap,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

function readStorage(key, fallback) {
  try {
    return JSON.parse(
      localStorage.getItem(key)
    ) ?? fallback;
  } catch {
    return fallback;
  }
}

export default function Dashboard() {
  const [result] = useState(() =>
    readStorage("careerCompassResult", null)
  );

  const [completedWeeks, setCompletedWeeks] =
    useState(() =>
      readStorage("careerCompassProgress", [])
    );

  const [activeTab, setActiveTab] =
    useState("overview");

  if (!result) {
    return (
      <main className="empty-dashboard">
        <Target size={60} color="#6366f1" />

        <h1>No Assessment Found</h1>

        <p>
          Complete your skill assessment to generate
          your personalized AI career dashboard.
        </p>

        <Link
          to="/assessment"
          className="primary-btn"
        >
          Start Assessment
          <ArrowRight size={18} />
        </Link>
      </main>
    );
  }

  const analysis = result.skill_analysis;
  const plan = result.ai_plan;
  const roadmap = plan.roadmap || [];
  const recommendations =
    result.recommendations || [];

  const score = analysis.match_percentage;

  const progress = roadmap.length
    ? Math.round(
        (completedWeeks.length / roadmap.length) * 100
      )
    : 0;

  const chartData = [
    {
      name: "Matched",
      value: score,
    },
    {
      name: "Missing",
      value: 100 - score,
    },
  ];

  function toggleWeek(week) {
    const updated = completedWeeks.includes(week)
      ? completedWeeks.filter(
          (item) => item !== week
        )
      : [...completedWeeks, week];

    setCompletedWeeks(updated);

    localStorage.setItem(
      "careerCompassProgress",
      JSON.stringify(updated)
    );
  }

  const tabs = [
    { id: "overview", label: "Overview", icon: Target },
    { id: "roadmap", label: "Learning Roadmap", icon: CalendarDays },
    { id: "projects", label: "Projects", icon: Code2 },
    { id: "interview", label: "Interview Prep", icon: Briefcase },
  ];

  return (
    <main className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <div className="eyebrow">
            <Sparkles size={16} />
            AI Career Intelligence
          </div>

          <h1>Your Career Dashboard</h1>

          <p>
            Welcome, {result.student}! Here is
            your personalized career development plan.
          </p>
        </div>

        <Link
          to="/assessment"
          className="secondary-btn"
        >
          <RefreshCw size={17} />
          New Assessment
        </Link>
      </div>

      <section className="career-banner">
        <div>
          <span>YOUR TARGET CAREER</span>
          <h2>{result.target_role}</h2>
          <p>{analysis.description}</p>
        </div>

        <Target size={65} />
      </section>

      <div className="dashboard-metrics">

        <article className="metric-card">
          <div className="metric-icon purple">
            <TrendingUp size={23} />
          </div>
          <span>Skill Match</span>
          <strong>{score}%</strong>
        </article>

        <article className="metric-card">
          <div className="metric-icon green">
            <CheckCircle2 size={23} />
          </div>
          <span>Matched Skills</span>
          <strong>
            {analysis.matched_skills.length}
          </strong>
        </article>

        <article className="metric-card">
          <div className="metric-icon orange">
            <AlertCircle size={23} />
          </div>
          <span>Missing Skills</span>
          <strong>
            {analysis.missing_skills.length}
          </strong>
        </article>

        <article className="metric-card">
          <div className="metric-icon blue">
            <CalendarDays size={23} />
          </div>
          <span>Roadmap Duration</span>
          <strong>
            {result.duration_weeks} Weeks
          </strong>
        </article>

      </div>

      <section className="dashboard-card progress-card">
        <div className="progress-heading">
          <div>
            <h3>
              <Trophy size={21} />
              Learning Progress
            </h3>

            <p>
              {completedWeeks.length} of{" "}
              {roadmap.length} weeks completed
            </p>
          </div>

          <strong>{progress}%</strong>
        </div>

        <div className="progress-track">
          <div
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <nav
        className="dashboard-tabs"
        aria-label="Dashboard sections"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={
                activeTab === tab.id
                  ? "dashboard-tab active"
                  : "dashboard-tab"
              }
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {activeTab === "overview" && (
        <>
          <div className="dashboard-grid">

            <section className="dashboard-card">
              <h3>
                <TrendingUp size={21} />
                Skill Match Analysis
              </h3>

              <div className="chart-container">
                <ResponsiveContainer
                  width="100%"
                  height={240}
                >
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      innerRadius={75}
                      outerRadius={100}
                      startAngle={90}
                      endAngle={-270}
                      stroke="none"
                    >
                      <Cell fill="#6366f1" />
                      <Cell fill="#e2e8f0" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>

                <div className="chart-center">
                  <strong>{score}%</strong>
                  <span>Skill Match</span>
                </div>
              </div>

              <p className="muted-text">
                Based on your self-reported skills
                compared with the selected career's
                required skills.
              </p>
            </section>

            <section className="dashboard-card">
              <h3>
                <Target size={21} />
                Career Recommendations
              </h3>

              {recommendations.map((career, index) => (
                <div
                  className="recommendation-item"
                  key={career.career}
                >
                  <div className="recommendation-title">
                    <strong>
                      {index + 1}. {career.career}
                    </strong>

                    <span>
                      {career.match_percentage}%
                    </span>
                  </div>

                  <div className="progress-track">
                    <div
                      style={{
                        width:
                          `${career.match_percentage}%`,
                      }}
                    />
                  </div>

                  <p>{career.description}</p>
                </div>
              ))}
            </section>

          </div>

          <div className="dashboard-grid">

            <section className="dashboard-card">
              <h3 className="green-heading">
                <CheckCircle2 size={21} />
                Your Matched Skills
              </h3>

              <div className="skill-options">
                {analysis.matched_skills.map(
                  (skill) => (
                    <span
                      className="result-skill matched"
                      key={skill}
                    >
                      <CheckCircle2 size={15} />
                      {skill}
                    </span>
                  )
                )}
              </div>

              {analysis.matched_skills.length === 0 && (
                <p className="muted-text">
                  Start with the foundational skills
                  in your learning roadmap.
                </p>
              )}
            </section>

            <section className="dashboard-card">
              <h3 className="orange-heading">
                <AlertCircle size={21} />
                Skills You Need to Learn
              </h3>

              <div className="skill-options">
                {analysis.missing_skills.map(
                  (skill) => (
                    <span
                      className="result-skill missing"
                      key={skill}
                    >
                      <AlertCircle size={15} />
                      {skill}
                    </span>
                  )
                )}
              </div>

              {analysis.missing_skills.length === 0 && (
                <p className="muted-text">
                  You have reported all the skills
                  in this career's skill checklist.
                  Continue practicing through projects.
                </p>
              )}
            </section>

          </div>

          <section className="dashboard-card ai-insight-card">
            <h3>
              <Sparkles size={23} />
              AI Career Insights
            </h3>

            <h4>Career Summary</h4>
            <p>{plan.career_summary}</p>

            <h4>Your Strengths</h4>

            <ul>
              {plan.strengths.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h4>Priority Skills</h4>

            <div className="skill-options">
              {plan.priority_skills.map(
                (skill, index) => (
                  <span
                    key={index}
                    className="result-skill priority"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>

            <h4>Skill Gap Explanation</h4>
            <p>{plan.skill_gap_explanation}</p>

            <h4>Personalized Career Advice</h4>
            <p>{plan.career_advice}</p>

            <button
              className="primary-btn"
              onClick={() => setActiveTab("roadmap")}
            >
              View My Learning Roadmap
              <ArrowRight size={18} />
            </button>
          </section>
        </>
      )}

      {activeTab === "roadmap" && (
        <section className="roadmap-section">
          <div className="dashboard-card">
            <h3>
              <CalendarDays size={22} />
              Your Personalized Learning Roadmap
            </h3>

            <p className="muted-text">
              {result.duration_weeks} weeks ·{" "}
              {result.hours_per_week} hours per week
            </p>
          </div>

          {roadmap.map((week) => {
            const completed =
              completedWeeks.includes(week.week);

            return (
              <article
                key={week.week}
                className={
                  completed
                    ? "dashboard-card week-card completed"
                    : "dashboard-card week-card"
                }
              >
                <div className="week-header">
                  <div className="week-number">
                    {completed
                      ? <CheckCircle2 size={25} />
                      : week.week}
                  </div>

                  <div className="week-title">
                    <small>WEEK {week.week}</small>
                    <h3>{week.title}</h3>
                  </div>

                  <span className="hours-badge">
                    <Clock size={15} />
                    {week.hours} hrs
                  </span>
                </div>

                <h4>Topics to Learn</h4>

                <div className="skill-options">
                  {week.topics.map((topic, index) => (
                    <span
                      key={index}
                      className="result-skill priority"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <h4>Learning Activities</h4>

                <ul>
                  {week.activities.map(
                    (activity, index) => (
                      <li key={index}>{activity}</li>
                    )
                  )}
                </ul>

                <div className="milestone-box">
                  <Trophy size={22} />

                  <div>
                    <strong>Weekly Milestone</strong>
                    <p>{week.milestone}</p>
                  </div>
                </div>

                <label className="complete-week">
                  <input
                    type="checkbox"
                    checked={completed}
                    onChange={() =>
                      toggleWeek(week.week)
                    }
                  />

                  {completed
                    ? "Week completed"
                    : "Mark week as completed"}
                </label>
              </article>
            );
          })}
        </section>
      )}

      {activeTab === "projects" && (
        <section>
          <div className="dashboard-card">
            <h3>
              <Code2 size={22} />
              Recommended Portfolio Projects
            </h3>

            <p className="muted-text">
              Apply your learning through practical
              projects for your target career.
            </p>
          </div>

          <div className="project-grid">
            {plan.projects.map((project, index) => (
              <article
                className="dashboard-card project-card"
                key={index}
              >
                <div className="feature-icon">
                  <Code2 size={27} />
                </div>

                <span className="difficulty-badge">
                  {project.difficulty}
                </span>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <h4>Skills Practiced</h4>

                <div className="skill-options">
                  {project.skills.map(
                    (skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="result-skill priority"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>

                <h4>Expected Outcome</h4>
                <p>{project.expected_outcome}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === "interview" && (
        <section className="dashboard-card">
          <h3>
            <Briefcase size={23} />
            Interview Preparation
          </h3>

          <p className="muted-text">
            AI-generated preparation recommendations
            for {result.target_role} roles.
          </p>

          {plan.interview_preparation.map(
            (item, index) => (
              <div
                className="interview-item"
                key={index}
              >
                <div className="feature-icon">
                  <BookOpen size={22} />
                </div>

                <div>
                  <strong>
                    Preparation Step {index + 1}
                  </strong>

                  <p>{item}</p>
                </div>
              </div>
            )
          )}

          <div className="milestone-box">
            <GraduationCap size={25} />

            <div>
              <strong>Career Mentor Advice</strong>
              <p>{plan.career_advice}</p>
            </div>
          </div>
        </section>
      )}

      <p className="privacy-note">
        Powered by Groq AI. Career recommendations
        are educational guidance, not a guarantee
        of employment. Progress is stored in this browser.
      </p>

    </main>
  );
}