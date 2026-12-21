
const experiences = [
  {
    role: "Front-End Developer Intern",
    company: "Lamda Tech Softics",
    duration: "December 11 - 27, 2025",
    type: "Internship",
    icon: "💻",
    description:
      "Completed a Front-End Development internship and gained practical exposure to web development concepts and building user interfaces."
  }
];

function Experience() {
  return (
    <section className="experience-section" id="experience">

      <div className="section-heading">
        <p>MY PROFESSIONAL JOURNEY</p>
        <h2>My <span>Experience</span></h2>
      </div>

      <div className="experience-container">

        {experiences.map((item) => (
          <div className="experience-card" key={item.role}>

            <span className="experience-icon">
              {item.icon}
            </span>

            <div className="experience-details">
              <span className="experience-type">
                {item.type}
              </span>

              <h3>{item.role}</h3>
              <h4>{item.company}</h4>

              <p className="experience-duration">
                {item.duration}
              </p>

              <p>{item.description}</p>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Experience;
