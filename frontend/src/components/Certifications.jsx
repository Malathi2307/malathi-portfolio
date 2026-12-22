
import "./Certifications.css";

const certifications = [
  {
    title: "Design Thinking",
    provider: "Infosys",
    icon: "💡"
  },
  {
    title: "Programming Using Java",
    provider: "Infosys",
    icon: "☕"
  },
  {
    title: "Programming in Java",
    provider: "NPTEL",
    achievement: "Elite Silver",
    icon: "🏅"
  },
  {
    title: "LeetCode",
    provider: "Problem Solving",
    achievement: "50+ Problems Solved",
    icon: "💻"
  }
];

function Certifications() {
  return (
    <section
      className="certifications-section"
      id="certifications"
    >

      <div className="section-heading">
        <p>MY ACHIEVEMENTS</p>
        <h2>
          Certifications & <span>Achievements</span>
        </h2>
      </div>

      <div className="certifications-grid">

        {certifications.map((item) => (
          <div
            className="certification-card"
            key={item.title}
          >

            <span className="certification-icon">
              {item.icon}
            </span>

            <h3>{item.title}</h3>

            <p>{item.provider}</p>

            {item.achievement && (
              <strong>{item.achievement}</strong>
            )}

          </div>
        ))}

      </div>

    </section>
  );
}

export default Certifications;
