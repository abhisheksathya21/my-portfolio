import { FiGithub, FiTwitter, FiLinkedin, FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#2c0735] to-[#1a0933] text-gray-100 py-16 px-6 mt-0">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Section */}
        <div>
          <h2 className="text-2xl font-bold text-pink-300 mb-2">
            Abhishek
          </h2>
          <p className="text-purple-200 mb-6">
            MERN Stack Developer passionate about creating modern web applications
            with clean code and great user experiences.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 bg-[#1a0933] rounded shadow hover:text-pink-400 transition"
            >
              <FiGithub className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-[#1a0933] rounded shadow hover:text-indigo-400 transition"
            >
              <FiLinkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-[#1a0933] rounded shadow hover:text-blue-400 transition"
            >
              <FiTwitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-[#1a0933] rounded shadow hover:text-pink-500 transition"
            >
              <FiMail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-purple-100 mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-pink-300 transition">Home</a></li>
            <li><a href="#about" className="hover:text-pink-300 transition">About</a></li>
            <li><a href="#skills" className="hover:text-pink-300 transition">Skills</a></li>
            <li><a href="#projects" className="hover:text-pink-300 transition">Projects</a></li>
            <li><a href="#education" className="hover:text-pink-300 transition">Education</a></li>
            <li><a href="#" className="hover:text-pink-300 transition">Contact</a></li>
          </ul>
        </div>

        {/* Technologies */}
        <div>
          <h3 className="text-lg font-semibold text-purple-100 mb-4">Technologies</h3>
          <ul className="space-y-2 text-purple-300">
            <li>React.js</li>
            <li>Node.js</li>
            <li>MongoDB</li>
            <li>Express.js</li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-[#3b2752] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-purple-400">
        <p>© 2025 Abhishek. All rights reserved.</p>
        <p className="mt-4 md:mt-0">
          Built with <span className="text-pink-300">{"</>"}</span> and ☕
        </p>
      </div>
    </footer>
  );
};

export default Footer;
