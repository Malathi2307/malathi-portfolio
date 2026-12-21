
const projects = [
  {
    title: "Online Food Ordering Website",
    category: "Web Development",
    description:
      "A web-based food ordering application designed to make browsing food items and placing orders simple and convenient.",
    technologies: ["HTML", "CSS", "JavaScript"],
    icon: "🍔",
    status: "Project"
  },
  {
    title: "Library Management System",
    category: "Application Development",
    description:
      "A library management application developed using Kotlin to organize library-related information and simplify management tasks.",
    technologies: ["Kotlin"],
    icon: "📚",
    status: "Project"
  },
  {
    title: "Personal Portfolio Website",
    category: "Full Stack Development",
    description:
      "A personal portfolio website built to showcase my profile, technical skills, education, projects and contact information.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    icon: "💻",
    status: "In Progress"
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">

      <div className="section-heading">
        <p>WHAT I HAVE BUILT</p>
        <h2>My <span>Projects</span></h2>
      </div>

      <div className="projects-grid">

        {projects.map((project, index) => (
          <div
            className="project-card"
            key={project.title}
            style={{
              animationDelay: `${index * 0.15}s`
            }}
          >
            <span className="project-icon">
              {project.icon}
            </span>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <span className="project-status">
              {project.status}
            </span>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;
