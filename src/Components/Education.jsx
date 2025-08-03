import { motion } from "framer-motion";
import { MdSchool } from "react-icons/md";
import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-28 px-6 sm:px-10 lg:px-24 bg-gradient-to-b from-[#2c0735] via-[#22072f] to-[#1a0933] text-white overflow-hidden"
    >
      {/* Background blurred circles */}
      <div className="absolute top-[-10%] left-[-5%] w-[350px] h-[350px] bg-purple-400/10 rounded-full blur-[120px] z-0"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] z-0"></div>
      <div className="absolute top-[50%] left-[35%] w-[200px] h-[200px] bg-cyan-400/5 rounded-full blur-[120px] z-0"></div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 40, damping: 25, duration: 1 }}
        className="text-center relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-300 to-purple-200 bg-clip-text text-transparent mb-4">
          Education
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          My academic background has laid a strong foundation in software development and engineering principles.
        </p>
      </motion.div>

      <div className="mt-16 relative z-10">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 h-full w-1 bg-gradient-to-b from-violet-600 via-purple-600 to-indigo-600 rounded-full"></div>

        <div className="space-y-16 pl-16">
          {/* Brocamp */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 50, damping: 20, duration: 1 }}
            className="relative"
          >
            <div className="absolute left-[-46px] top-2 bg-purple-500 text-white p-3 rounded-full shadow-md">
              <MdSchool size={24} />
            </div>
            <div className="bg-gradient-to-br from-[#2d0838] to-[#1c0935] border border-purple-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-purple-300">Brocamp - Brototype, Kochi</h3>
              <p className="text-sm text-gray-400 mb-2">Aug 2024 - Present</p>
              <p className="text-gray-300">
                Immersive program focused on Full Stack Development using the MERN Stack. Built multiple real-world projects including an e-commerce platform and clone applications.
              </p>
            </div>
          </motion.div>

          {/* Diploma */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 50, damping: 20, duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute left-[-46px] top-2 bg-indigo-600 text-white p-3 rounded-full shadow-md">
              <FaGraduationCap size={24} />
            </div>
            <div className="bg-gradient-to-br from-[#2d0838] to-[#1c0935] border border-indigo-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-purple-300">
                Govt. Polytechnic College, Shoranur
              </h3>
              <p className="text-sm text-gray-400 mb-2">2020 - 2023</p>
              <p className="text-gray-300">
                Completed 3-year Diploma in Computer Engineering. Learned foundational programming and completed internships in Java, C, and Full Stack development.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
