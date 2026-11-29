
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  User,
  GraduationCap,
  Code2,
  Target,
  Clock,
  LoaderCircle,
  AlertCircle,
  Check,
} from "lucide-react";

import {
  getCareers,
  generateRoadmap,
} from "../services/api";

const interestOptions = [
  "Web Development",
  "Software Development",
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Cloud Computing",
  "Cybersecurity",
  "DevOps",
  "Data Analytics",
];

export default function Assessment() {
  const navigate = useNavigate();

  const [careers, setCareers] = useState([]);
  const [availableSkills, setAvailableSkills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [error, setError] = useState("");
  const [customSkill, setCustomSkill] = useState("");

  const [profile, setProfile] = useState({
    name: "",
    education: "",
    interests: [],
    skills: [],
    experience_level: "Beginner",
    target_role: "Not sure",
    hours_per_week: 10,
    duration_weeks: 4,
  });

  useEffect(() => {
    async function loadCareers() {
      try {
        const data = await getCareers();

        setCareers(data);

        const skills = [
          ...new Set(
            data.flatMap((career) => career.skills)
          ),
        ].sort();

        setAvailableSkills(skills);
      } catch {
        setError(
          "Unable to connect to the backend. Make sure FastAPI is running."
        );
      } finally {
        setCatalogLoading(false);
      }
    }

    loadCareers();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]:
        name === "hours_per_week" ||
        name === "duration_weeks"
          ? Number(value)
          : value,
    }));
  }

  function toggleOption(field, value) {
    setProfile((previous) => ({
      ...previous,
      [field]: previous[field].includes(value)
        ? previous[field].filter(
            (item) => item !== value
          )
        : [...previous[field], value],
    }));
  }

  function addCustomSkill() {
    const skill = customSkill.trim();

    if (!skill) return;

    const existing = availableSkills.find(
      (item) =>
        item.toLowerCase() === skill.toLowerCase()
    );

    const selectedSkill = existing || skill;

    if (!existing) {
      setAvailableSkills((previous) =>
        [...previous, skill].sort()
      );
    }

    setProfile((previous) => ({
      ...previous,
      skills: previous.skills.includes(selectedSkill)
        ? previous.skills
        : [...previous.skills, selectedSkill],
    }));

    setCustomSkill("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await generateRoadmap({
        ...profile,
        name: profile.name.trim(),
        education: profile.education.trim(),
      });

      localStorage.setItem(
        "careerCompassProfile",
        JSON.stringify(profile)
      );

      localStorage.setItem(
        "careerCompassResult",
        JSON.stringify(result)
      );

      localStorage.removeItem(
        "careerCompassProgress"
      );

      navigate("/dashboard");
    } catch (err) {
      const detail = err.response?.data?.detail;

      setError(
        typeof detail === "string"
          ? detail
          : "Unable to generate roadmap. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="assessment-page">
      <div className="section-heading">
        <div className="eyebrow">
          <Sparkles size={16} />
          AI Career Assessment
        </div>

        <h2>Discover Your Career Path</h2>

        <p>
          Tell us about yourself and receive a
          personalized career development roadmap.
        </p>
      </div>

      <form
        className="assessment-form"
        onSubmit={handleSubmit}
      >
        <section className="form-section">
          <h3>
            <User size={22} />
            Personal Information
          </h3>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="name">Full Name</label>

              <input
                id="name"
                name="name"
                placeholder="Enter your name"
                value={profile.name}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="education">
                Education
              </label>

              <input
                id="education"
                name="education"
                placeholder="Example: B.Tech CSE"
                value={profile.education}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="experience_level">
                Experience Level
              </label>

              <select
                id="experience_level"
                name="experience_level"
                value={profile.experience_level}
                onChange={handleChange}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="target_role">
                Target Career
              </label>

              <select
                id="target_role"
                name="target_role"
                value={profile.target_role}
                onChange={handleChange}
              >
                <option value="Not sure">
                  Not sure — Recommend a career
                </option>

                {careers.map((career) => (
                  <option
                    key={career.title}
                    value={career.title}
                  >
                    {career.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="form-section">
          <h3>
            <Target size={22} />
            Career Interests
          </h3>

          <p>Select the areas that interest you.</p>

          <div className="skill-options">
            {interestOptions.map((interest) => (
              <button
                type="button"
                key={interest}
                aria-pressed={
                  profile.interests.includes(interest)
                }
                className={`skill-chip ${
                  profile.interests.includes(interest)
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  toggleOption("interests", interest)
                }
              >
                {profile.interests.includes(interest) && (
                  <Check size={15} />
                )}

                {interest}
              </button>
            ))}
          </div>
        </section>

        <section className="form-section">
          <h3>
            <Code2 size={22} />
            Current Technical Skills
          </h3>

          <p>
            Select the skills you already know.
            You can leave this empty if you are
            completely new to technology.
          </p>

          <div className="selected-count">
            {profile.skills.length} skills selected
          </div>

          {catalogLoading && <p>Loading skills...</p>}

          <div className="skill-options">
            {availableSkills.map((skill) => (
              <button
                type="button"
                key={skill}
                aria-pressed={
                  profile.skills.includes(skill)
                }
                className={`skill-chip ${
                  profile.skills.includes(skill)
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  toggleOption("skills", skill)
                }
              >
                {profile.skills.includes(skill) && (
                  <Check size={15} />
                )}

                {skill}
              </button>
            ))}
          </div>

          <div className="custom-skill">
            <input
              aria-label="Custom technical skill"
              placeholder="Add another skill"
              value={customSkill}
              maxLength={80}
              onChange={(event) =>
                setCustomSkill(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addCustomSkill();
                }
              }}
            />

            <button
              type="button"
              className="secondary-btn"
              onClick={addCustomSkill}
            >
              Add Skill
            </button>
          </div>
        </section>

        <section className="form-section">
          <h3>
            <Clock size={22} />
            Learning Preferences
          </h3>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="hours_per_week">
                Study Hours Per Week
              </label>

              <input
                id="hours_per_week"
                type="number"
                name="hours_per_week"
                min="1"
                max="80"
                value={profile.hours_per_week}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="duration_weeks">
                Roadmap Duration
              </label>

              <select
                id="duration_weeks"
                name="duration_weeks"
                value={profile.duration_weeks}
                onChange={handleChange}
              >
                <option value={1}>1 Week</option>
                <option value={2}>2 Weeks</option>
                <option value={4}>4 Weeks</option>
                <option value={8}>8 Weeks</option>
                <option value={12}>12 Weeks</option>
                <option value={16}>16 Weeks</option>
              </select>
            </div>
          </div>

          <div className="learning-summary">
            <GraduationCap size={24} />

            <div>
              <strong>
                {profile.hours_per_week *
                  profile.duration_weeks}{" "}
                total learning hours
              </strong>

              <p>
                Across {profile.duration_weeks} weeks
                of personalized learning.
              </p>
            </div>
          </div>
        </section>

        {error && (
          <div className="error-message" role="alert">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <button
          type="submit"
          className="primary-btn generate-btn"
          disabled={
            loading ||
            catalogLoading ||
            careers.length === 0
          }
        >
          {loading ? (
            <>
              <LoaderCircle
                size={22}
                className="spinner"
              />
              Generating Your AI Roadmap...
            </>
          ) : (
            <>
              <Sparkles size={22} />
              Generate My AI Roadmap
            </>
          )}
        </button>

        {loading && (
          <p className="loading-message" role="status">
            Our AI is analyzing your skills and
            preparing your personalized learning plan.
            This may take a minute or longer.
          </p>
        )}

        <p className="privacy-note">
          Your assessment is processed by our AI
          service. Results are saved in this browser.
          Do not enter sensitive personal information.
        </p>
      </form>
    </main>
  );
}
