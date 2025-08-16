// src/Pages/About.jsx
function About() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-3xl bg-white shadow-xl rounded-2xl p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">About Me</h1>

        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Hi, I’m{" "}
          <span className="font-semibold text-blue-600">Dharshini Ganesan</span>
          , a passionate{" "}
          <span className="font-semibold">Frontend Developer</span> with a love
          for building modern, responsive, and user-friendly web applications.
        </p>

        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          I specialize in crafting clean UI/UX experiences using React.js,
          Tailwind CSS, and modern JavaScript (ES6+). I enjoy transforming
          creative ideas into interactive, functional designs that work
          seamlessly across all devices.
        </p>

        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Beyond coding, I am always learning and keeping up with the latest
          frontend technologies, performance optimizations, and design trends.
          My goal is to create web applications that are not only visually
          appealing but also accessible and efficient.
        </p>
      </div>
    </div>
  );
}

export default About;
