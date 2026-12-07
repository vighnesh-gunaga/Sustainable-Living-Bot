
import { useState } from "react";
import "./FeaturePages.css";

const tips = [
  {
    icon: "♻️",
    title: "Reduce Plastic",
    description: "Replace single-use plastic with reusable alternatives.",
    prompt: "How can I reduce plastic usage in my daily life?",
  },
  {
    icon: "💧",
    title: "Save Water",
    description: "Use water carefully and avoid unnecessary wastage.",
    prompt: "Give me 10 practical water-saving tips.",
  },
  {
    icon: "💡",
    title: "Save Energy",
    description: "Reduce electricity consumption at home.",
    prompt: "How can I reduce electricity consumption?",
  },
  {
    icon: "🌱",
    title: "Plant More",
    description: "Start a small garden and grow native plants.",
    prompt: "How can I start a sustainable home garden?",
  },
  {
    icon: "🚲",
    title: "Green Transport",
    description: "Choose walking, cycling or public transport.",
    prompt: "What are the benefits of sustainable transportation?",
  },
  {
    icon: "🥗",
    title: "Eat Sustainably",
    description: "Reduce food waste and choose local seasonal food.",
    prompt: "How can I make my food habits more sustainable?",
  },
];

const resources = [
  {
    icon: "♻️",
    title: "Recycling Guide",
    description: "Learn how to separate and recycle household waste.",
    prompt: "Explain household waste segregation and recycling.",
  },
  {
    icon: "🌍",
    title: "Climate Change",
    description: "Understand climate change and its environmental impact.",
    prompt: "Explain climate change in simple language.",
  },
  {
    icon: "⚡",
    title: "Renewable Energy",
    description: "Learn about solar, wind and clean energy.",
    prompt: "Explain renewable energy and its advantages.",
  },
  {
    icon: "💧",
    title: "Water Conservation",
    description: "Discover methods to protect and conserve water.",
    prompt: "Give me a complete water conservation guide.",
  },
];

export default function FeaturePages({
  activePage,
  onAskAI,
}) {
  const [dailyGoal, setDailyGoal] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  if (activePage === "Eco Tips") {
    return (
      <section className="feature-page">
        <div className="feature-heading">
          <span>YOUR GREEN JOURNEY</span>
          <h1>Eco Tips 🌿</h1>
          <p>Small changes today create a greener tomorrow.</p>
        </div>

        <div className="feature-tip-grid">
          {tips.map((tip) => (
            <article className="feature-card" key={tip.title}>
              <div className="feature-icon">{tip.icon}</div>
              <h3>{tip.title}</h3>
              <p>{tip.description}</p>
              <button onClick={() => onAskAI(tip.prompt)}>
                Explore with AI →
              </button>
            </article>
          ))}
        </div>

        <div className="feature-banner">
          <div>
            <span>DAILY GREEN CHALLENGE</span>
            <h2>Make one sustainable choice today!</h2>
            <p>Ask EcoLife AI for a challenge you can complete today.</p>
          </div>
          <button
            onClick={() =>
              onAskAI("Give me one achievable daily sustainability challenge.")
            }
          >
            Get My Challenge →
          </button>
        </div>
      </section>
    );
  }

  if (activePage === "My Impact") {
    return (
      <section className="feature-page">
        <div className="feature-heading">
          <span>YOUR ENVIRONMENTAL PROGRESS</span>
          <h1>My Impact 🌍</h1>
          <p>Understand your sustainability journey.</p>
        </div>

        <div className="impact-cards">
          <article className="feature-card">
            <div className="feature-icon">🌳</div>
            <h2>2.5 kg</h2>
            <p>CO₂ emissions avoided</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">♻️</div>
            <h2>1.2 kg</h2>
            <p>Waste reduced</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">💧</div>
            <h2>120 L</h2>
            <p>Water saved</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">⚡</div>
            <h2>8 kWh</h2>
            <p>Energy saved</p>
          </article>
        </div>

        <div className="feature-card progress-card">
          <h2>Your Green Progress</h2>
          <p>Illustrative demo progress — not measured personal data.</p>

          {[
            ["Waste reduction", 70],
            ["Water conservation", 55],
            ["Energy saving", 80],
            ["Green habits", 60],
          ].map(([name, value]) => (
            <div className="progress-item" key={name}>
              <div className="progress-label">
                <span>{name}</span>
                <strong>{value}%</strong>
              </div>
              <div className="progress-track">
                <div style={{ width: `${value}%` }} />
              </div>
            </div>
          ))}
        </div>

        <button
          className="feature-primary-button"
          onClick={() =>
            onAskAI("Help me create a personal sustainability improvement plan.")
          }
        >
          Improve My Impact →
        </button>
      </section>
    );
  }

  if (activePage === "Resources") {
    return (
      <section className="feature-page">
        <div className="feature-heading">
          <span>LEARN AND DISCOVER</span>
          <h1>Green Resources 📚</h1>
          <p>Explore useful sustainability topics with your AI assistant.</p>
        </div>

        <div className="feature-tip-grid">
          {resources.map((resource) => (
            <article className="feature-card" key={resource.title}>
              <div className="feature-icon">{resource.icon}</div>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
              <button onClick={() => onAskAI(resource.prompt)}>
                Learn More →
              </button>
            </article>
          ))}
        </div>

        <div className="feature-banner">
          <div>
            <span>NEED HELP?</span>
            <h2>Ask EcoLife AI anything.</h2>
            <p>Get simple explanations and practical suggestions.</p>
          </div>
          <button
            onClick={() =>
              onAskAI("Suggest trusted resources to learn about sustainability.")
            }
          >
            Ask AI →
          </button>
        </div>
      </section>
    );
  }

  if (activePage === "Settings") {
    return (
      <section className="feature-page">
        <div className="feature-heading">
          <span>PERSONALIZE YOUR EXPERIENCE</span>
          <h1>Settings ⚙️</h1>
          <p>Manage your EcoLife application preferences.</p>
        </div>

        <div className="settings-card">
          <h3>Application Preferences</h3>

          <label className="setting-row">
            <div>
              <strong>Daily Green Goals</strong>
              <p>Show daily sustainability challenges.</p>
            </div>
            <input
              type="checkbox"
              checked={dailyGoal}
              onChange={(e) => setDailyGoal(e.target.checked)}
            />
          </label>

          <label className="setting-row">
            <div>
              <strong>Notifications</strong>
              <p>Enable sustainability reminders.</p>
            </div>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
          </label>

          <label className="setting-row">
            <div>
              <strong>Dark Mode Preference</strong>
              <p>Save your preferred appearance setting.</p>
            </div>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={(e) => setDarkMode(e.target.checked)}
            />
          </label>

          <p className="settings-note">
            These preferences currently stay in this page's React state.
            Persistent saving and full dark mode can be added next.
          </p>
        </div>
      </section>
    );
  }

  return null;
}
