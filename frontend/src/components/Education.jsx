
const education = [
  {
    degree: "B.E Computer Science and Engineering",
    institution: "Kamaraj College of Engineering and Technology",
    year: "2024 - 2028",
    score: "GPA: 8.5",
    icon: "🎓"
  },
  {
    degree: "Higher Secondary Certificate (12th)",
    institution: "S.F.S Matriculation Higher Secondary School",
    year: "2023 - 2024",
    score: "Percentage: 85.2%",
    icon: "📚"
  },
  {
    degree: "Secondary School Certificate (10th)",
    institution: "S.F.S Matriculation Higher Secondary School",
    year: "2021 - 2022",
    score: "Percentage: 80.8%",
    icon: "🏫"
  }
];

function Education() {
  return (
    <section className="education-section" id="education">

      <div className="section-heading">
        <p>MY ACADEMIC BACKGROUND</p>
        <h2>My <span>Education</span></h2>
      </div>

      <div className="education-container">

        {education.map((item, index) => (
          <div
            className="education-card"
            key={item.degree}
            style={{
              animationDelay: `${index * 0.2}s`
            }}
          >
            <span className="education-icon">
              {item.icon}
            </span>

            <div className="education-details">
              <h3>{item.degree}</h3>
              <h4>{item.institution}</h4>
              <p>{item.year}</p>
              <strong>{item.score}</strong>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Education;
