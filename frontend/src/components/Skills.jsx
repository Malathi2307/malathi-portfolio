
const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", icon: "⚡" },
      { name: "Python", icon: "🐍" },
      { name: "Java", icon: "☕" },
      { name: "Kotlin", icon: "🟣" }
    ]
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML", icon: "🌐" },
      { name: "CSS", icon: "🎨" },
      { name: "React.js", icon: "⚛️" },
      { name: "Node.js", icon: "🟢" },
      { name: "Express.js", icon: "🚀" }
    ]
  },
  {
    title: "Database & Tools",
    skills: [
      { name: "MongoDB", icon: "🍃" },
      { name: "MySQL", icon: "🗄️" },
      { name: "Git & GitHub", icon: "🐙" },
      { name: "Canva", icon: "🖌️" },
      { name: "Figma", icon: "🎯" }
    ]
  }
];

function Skills() {
  return (
    <section className="skills-section" id="skills">

      <div className="section-heading">
        <p>MY TECHNICAL EXPERTISE</p>
        <h2>My <span>Skills</span></h2>
      </div>

      {skillCategories.map((category) => (
        <div className="skill-category" key={category.title}>

          <h3 className="skill-category-title">
            {category.title}
          </h3>

          <div className="skills-grid">
            {category.skills.map((skill, index) => (
              <div
                className="skill-card"
                key={skill.name}
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <span>{skill.icon}</span>
                <h3>{skill.name}</h3>
              </div>
            ))}
          </div>

        </div>
      ))}

    </section>
  );
}

export default Skills;
