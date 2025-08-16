// src/Pages/Projects.jsx
function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio built with React and TailwindCSS to showcase my skills, projects, and resume.",
      tech: ["React", "TailwindCSS"],
      link: "https://github.com/Dharshiniganesan15/Fullstack.git",
    },
    {
      title: "E-Commerce App",
      description:
        "A full-stack e-commerce application with product listings, cart, and payment integration.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "https://github.com/Dharshiniganesan15/Fullstack.git",
    },
    {
      title: "Weather Dashboard",
      description:
        "A weather forecast app using OpenWeather API with dynamic UI and city search feature.",
      tech: ["React", "API Integration", "CSS"],
      link: "https://github.com/Dharshiniganesan15/Fullstack.git",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
        My Projects
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition duration-300"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              {project.title}
            </h2>
            <p className="text-gray-600 mb-3">{project.description}</p>
            <p className="text-sm text-gray-500 mb-4">
              <span className="font-medium text-gray-700">Tech:</span>{" "}
              {project.tech.join(", ")}
            </p>
            <a
              href={project.link}
              
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
