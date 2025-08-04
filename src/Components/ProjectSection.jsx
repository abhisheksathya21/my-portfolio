import { useRef, useEffect } from "react"
import { gsap } from "gsap/gsap-core";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SlShareAlt } from "react-icons/sl";

const ProjectSection = () => {
    const sectionRef = useRef(null)
    const titleRef = useRef(null)
    const titleLineRef = useRef(null);
    const projectsGridRef = useRef(null);
    const projectRefs = useRef([]);
    
    // Projects data
    const projectImages = [
    {
        id: 1,
        title: "Netflix-Clone",
        imageSrc: "images/project1.png",
        description: "A Netflix clone with user authentication",
        stack: "ReactJS, JavaScript"
    },
    {
        id: 2,
        title: "Beats4U",
        imageSrc: "/images/project2.png",
        description: "E-commerce platform with user side and admin side",
        stack: "MongoDB, JavaScript, Express, EJS"
    },
    {
        id: 3,
        title: "Olx-Clone",
        imageSrc: "/images/project3.png",
        description: "E-commerce marketplace for buying and selling products locally",
        stack: "ReactJS, JavaScript"
    }
];

    // Function to add project refs
    const addToProjectRefs = (el) => {
        if (el && !projectRefs.current.includes(el)) {
            projectRefs.current.push(el);
        }
    };

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

        // Clean up function
        const cleanup = () => {
            ScrollTrigger.getAll().forEach(trigger => {
                if (trigger.vars.trigger === sectionRef.current) {
                    trigger.kill();
                }
            });
        }

        // Title animation - matching About section style
        if (titleRef.current) {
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
            )
        }

        // Title line animation - matching About section style with blur
        if (titleLineRef.current) {
            gsap.fromTo(
                titleLineRef.current,
                { 
                    width: "0%", 
                    opacity: 0,
                    filter: "blur(5px)"
                },
                {
                    width: "100%",
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 1.5,
                    delay: 0.2,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 40%",
                        toggleActions: "play none none reverse",
                    }
                }
            )
        }

        // Projects grid entrance animation
        if (projectsGridRef.current) {
            gsap.fromTo(
                projectsGridRef.current,
                { 
                    y: 100, 
                    opacity: 0, 
                    filter: "blur(10px)" 
                },
                {
                    y: 0,
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 1.5,
                    delay: 0.4,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 40%",
                        toggleActions: "play none none reverse"
                    }
                }
            )
        }

        // Individual project cards stagger animation
        projectRefs.current.forEach((project, index) => {
            if (project) {
                gsap.fromTo(
                    project,
                    { 
                        y: 80, 
                        opacity: 0,
                        scale: 0.8,
                        rotateY: -15
                    },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        rotateY: 0,
                        duration: 1.2,
                        delay: 0.6 + (index * 0.2),
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 40%",
                            toggleActions: "play none none reverse"
                        }
                    }
                )
            }
        });

        return cleanup;

    }, [projectImages.length])

    return (
        <section
            ref={sectionRef}
            id="projects"
            className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#0a0118] via-[#1a0b3d] to-[#000817] py-20">

            {/* Section title */}
            <div className="container mx-auto px-4 mb-16 relative z-10">
                <h2 
                    ref={titleRef} 
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-white drop-shadow-2xl mb-4 opacity-0"
                >
                    Featured Projects
                </h2>
                <div 
                    ref={titleLineRef} 
                    className="w-0 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto opacity-0"
                ></div>
            </div>

            {/* Projects Grid */}
            <div ref={projectsGridRef} className="container mx-auto px-4 opacity-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto">
                    {projectImages.map((project, index) => (
                        <div 
                            key={project.id}
                            ref={addToProjectRefs}
                            className="project-card group cursor-pointer transform-gpu perspective-1000"
                        >
                            <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 transition-all duration-500 hover:bg-white/10 hover:border-purple-400/30 hover:shadow-2xl hover:shadow-purple-500/20">
                                
                                {/* Project Image */}
                                <div className="relative overflow-hidden rounded-xl mb-6 group-hover:scale-105 transition-transform duration-700 ease-out">
                                    <img
                                        className="w-full h-48 sm:h-56 lg:h-64 object-cover transition-all duration-700 group-hover:scale-110"
                                        src={project.imageSrc}
                                        alt={`${project.title} project`}
                                        style={{
                                            filter: 'contrast(1.1) brightness(0.9)',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.filter = 'contrast(1.2) brightness(1.1) saturate(1.2)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.filter = 'contrast(1.1) brightness(0.9)';
                                        }}
                                    />
                                    
                                    {/* Overlay gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    
                                    {/* Hover glow effect */}
                                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-400/50 rounded-xl transition-all duration-500"></div>
                                </div>

                                {/* Project Content */}
                                <div className="space-y-4">
                                    <h3 className="flex items-center gap-3 text-xl md:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors duration-500">
                                        {project.title}
                                        <SlShareAlt className="text-lg opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                                    </h3>
                                    
                                    <p className="text-gray-300 text-sm md:text-base leading-relaxed group-hover:text-white transition-colors duration-500">
                                        {project.description}
                                    </p>
                                    
                                    {/* Tech stack indicators (optional) */}
                                    <div className="flex gap-2 mt-4">
                                        <span className="px-3 py-1 text-xs bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
                                            {project.stack}
                                        </span>
                                       
                                    </div>
                                </div>

                                {/* Animated background glow */}
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ProjectSection