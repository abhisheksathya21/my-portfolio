import { motion } from "framer-motion";
import Spline from "@splinetool/react-spline";

const HeroSection = () => {
  return (
    <section id="home"
    className="h-screen bg-gradient-to-b from-[#0a0118] via-[#1a0b3d] to-[#000817] flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden">
      {/* Left section */}
      <div className="z-40 xl:mb-0 mb-[20%]">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.3,
            duration: 1.5,
          }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold z-10 mb-6 bg-gradient-to-r from-white via-[#f8fafc] to-[#e2e8f0] bg-clip-text text-transparent drop-shadow-2xl"
        >
           Crafting Code,<br /> Fuelled by Passion
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.8,
            duration: 1.5,
          }}
          className="text-xl md:text-1xl lg:text-2xl text-[#a1a8b0] max-w-2xl drop-shadow-lg"
        >
         I'm a self-taught MERN stack developer, constantly learning and improving. I enjoy solving real problems and crafting clean, user-friendly web experiences with care and curiosity.
        </motion.p>
      </div>

      {/* Right section */}
      <Spline
        className="absolute xl:right-[-28%] right-0 top-[-10%] lg:top-0"
        scene="https://prod.spline.design/piY3CPhnkuEtnn2d/scene.splinecode"
      />
    </section>
  );
};

export default HeroSection;