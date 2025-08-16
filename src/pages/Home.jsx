export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center p-10 min-h-[70vh]">
      <h1 className="text-5xl font-extrabold text-blue-600">
        Welcome to My Portfolio 
      </h1>
      <p className="mt-4 text-lg text-gray-700 max-w-xl">
        I am a passionate developer who loves building modern web apps. Explore
        my skills, projects, and get in touch with me!
      </p>
      <a
        href="/projects"
        className="mt-6 px-6 py-3 bg-blue-600 text-white text-lg rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        View My Projects
      </a>
    </div>
  );
}
