import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const About = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const introRef = useRef(null);
  const starsRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      titleRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 40%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      introRef.current,
      { y: 100, opacity: 0, filter: "blur(10px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 40%",
          toggleActions: "play none none reverse",
        },
      }
    );

    starsRef.current.forEach((star, index) => {
      const direction = index % 2 === 0 ? 1 : -1;
      const speed = 0.5 + Math.random() * 0.5;

      gsap.to(star, {
        x: `${direction * (100 + index * 20)}`,
        y: `${direction * -50 - index * 10}`,
        rotation: direction * 360,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: speed,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === sectionRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  const addToStars = (el) => {
    if (el && !starsRef.current.includes(el)) {
      starsRef.current.push(el);
    }
  };

  return (
    <section
    id="about" //id
      ref={sectionRef}
      className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#0a0118] via-[#1a0b3d] to-[#000817]"
    >
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            ref={addToStars}
            key={`star-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${10 + i * 3}px`,
              height: `${10 + i * 3}px`,
              backgroundColor: "white",
              opacity: 0.2 + Math.random() * 0.4,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 min-h-screen flex flex-col justify-center items-center relative z-10">
        <div className="text-center mb-8 md:mb-16">
          <h1
            ref={titleRef}
            className="text-4xl md:text-6xl font-bold text-white drop-shadow-2xl"
          >
            About Me
          </h1>
        </div>

        <div
          ref={introRef}
          className="flex flex-col lg:flex-row justify-between items-center w-full max-w-7xl gap-8 lg:gap-16 opacity-0"
        >
          <div className="flex-1 max-w-2xl">
            <h3 className="text-lg md:text-2xl font-bold text-[#a1a8b0] tracking-wider leading-relaxed drop-shadow-lg">
             Hi, I'm Abhishek. I'm a MERN stack developer who enjoys building clean and user-friendly web applications. I believe in learning by doing and always try to improve my skills through real projects. I focus on writing simple, efficient code and creating smooth user experiences. Right now, I'm learning more about full-stack development and working on projects that help me grow as a developer.
            </h3>
          </div>

          <div className="flex-shrink-0">
            <img
              className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain mix-blend-lighten"
              src="images/bio.jpeg"
              alt="About section visual"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;