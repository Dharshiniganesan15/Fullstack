export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white p-4 mt-10 text-center">
      <p className="text-sm">
        © 2025 My Portfolio | Built with React +
        TailwindCSS
      </p>
      <p className="text-sm mt-2">
        Follow me on
        <a
          href="https://github.com/Dharshiniganesan15/Fullstack.git"
          target="_blank"
          rel="noreferrer"
          className="ml-2 text-blue-400 hover:underline"
        >
          GitHub
        </a>
      </p>
    </footer>
  );
}
