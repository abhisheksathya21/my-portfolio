import { FiGithub, FiTwitter, FiLinkedin, FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0a0118] via-[#1a0b3d] to-[#000817] text-gray-100 py-16 px-6 mt-0 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/3 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-white/2 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {/* Profile Section */}
        <div>
          <h2 className="text-2xl font-bold text-white drop-shadow-xl mb-2">
            Abhishek
          </h2>
          <p className="text-[#a1a8b0] mb-6 drop-shadow-lg">
            MERN Stack Developer passionate about creating modern web applications
            with clean code and great user experiences.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg shadow-xl hover:bg-white/10 hover:text-white hover:shadow-2xl transition-all duration-300 hover:scale-110"
            >
              <FiGithub className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg shadow-xl hover:bg-white/10 hover:text-white hover:shadow-2xl transition-all duration-300 hover:scale-110"
            >
              <FiLinkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg shadow-xl hover:bg-white/10 hover:text-white hover:shadow-2xl transition-all duration-300 hover:scale-110"
            >
              <FiTwitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg shadow-xl hover:bg-white/10 hover:text-white hover:shadow-2xl transition-all duration-300 hover:scale-110"
            >
              <FiMail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white drop-shadow-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#home" className="text-[#94a3b8] hover:text-white hover:drop-shadow-lg transition-all duration-300">Home</a></li>
            <li><a href="#about" className="text-[#94a3b8] hover:text-white hover:drop-shadow-lg transition-all duration-300">About</a></li>
            <li><a href="#skills" className="text-[#94a3b8] hover:text-white hover:drop-shadow-lg transition-all duration-300">Skills</a></li>
            <li><a href="#projects" className="text-[#94a3b8] hover:text-white hover:drop-shadow-lg transition-all duration-300">Projects</a></li>
            <li><a href="#education" className="text-[#94a3b8] hover:text-white hover:drop-shadow-lg transition-all duration-300">Education</a></li>
            <li><a href="#" className="text-[#94a3b8] hover:text-white hover:drop-shadow-lg transition-all duration-300">Contact</a></li>
          </ul>
        </div>

        {/* Technologies */}
        <div>
          <h3 className="text-lg font-semibold text-white drop-shadow-lg mb-4">Technologies</h3>
          <ul className="space-y-2 text-[#a1a8b0]">
            <li className="hover:text-white transition-colors duration-300">React.js</li>
            <li className="hover:text-white transition-colors duration-300">Node.js</li>
            <li className="hover:text-white transition-colors duration-300">MongoDB</li>
            <li className="hover:text-white transition-colors duration-300">Express.js</li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-[#94a3b8] relative z-10">
        <p className="drop-shadow-lg">© 2025 Abhishek. All rights reserved.</p>
        <p className="mt-4 md:mt-0 drop-shadow-lg">
          Built with <span className="text-white drop-shadow-lg">{"</>"}</span> and ☕
        </p>
      </div>
    </footer>
  );
};

export default Footer;