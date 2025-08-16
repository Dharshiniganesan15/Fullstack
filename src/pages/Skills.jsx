// src/Pages/Skills.jsx
function Skills() {
  const skills = [
    { name: "HTML5", level: "Advanced" },
    { name: "CSS3 / TailwindCSS", level: "Advanced" },
    { name: "JavaScript (ES6+)", level: "Intermediate" },
    { name: "React.js", level: "Intermediate" },
    { name: "Git & GitHub", level: "Intermediate" },
 
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-10 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">My Skills</h1>
      <p className="text-lg text-gray-700 mb-8 text-center max-w-2xl">
        As a passionate Frontend Developer, I focus on building responsive,
        interactive, and visually appealing web applications. Here are some of
        the technologies I work with:
      </p>

      <div className="grid md:grid-cols-2 gap-6 w-full max-w-3xl">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 flex justify-between items-center hover:shadow-lg transition"
          >
            <span className="font-medium text-gray-800">{skill.name}</span>
            <span className="text-blue-600 text-sm">{skill.level}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
