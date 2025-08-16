// src/Pages/Contact.jsx
function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 p-10 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Contact Me</h1>
      <p className="text-lg text-gray-700 mb-8 text-center max-w-xl">
        I’d love to connect with you! Whether it’s about collaboration, job
        opportunities, or just to say hi — feel free to reach out.
      </p>

      <div className="space-y-4 w-full max-w-md">
        <div className="bg-white shadow-md rounded-lg p-4 flex items-center justify-between">
          <span className="font-medium text-gray-800">GitHub:</span>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            github.com/yourusername
          </a>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4 flex items-center justify-between">
          <span className="font-medium text-gray-800">Email:</span>
          <a
            href="mailto:yourname@email.com"
            className="text-blue-600 hover:underline"
          >
            yourname@email.com
          </a>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4 flex items-center justify-between">
          <span className="font-medium text-gray-800">LinkedIn:</span>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            linkedin.com/in/yourprofile
          </a>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4 flex items-center justify-between">
          <span className="font-medium text-gray-800">Phone:</span>
          <a href="tel:+911234567890" className="text-blue-600 hover:underline">
            +91 12345 67890
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
