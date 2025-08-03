import { useRef, useEffect } from "react"
import { gsap } from "gsap/gsap-core";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SlShareAlt } from "react-icons/sl";
//hey abhishek
const ProjectSection = () => {

    const sectionRef = useRef(null)
    const titleRef = useRef(null)
    const titleLineRef = useRef(null);
    const triggerRef = useRef(null);
    const horizontalRef = useRef(null);
    
    // Projects data
    const projectImages = [
        {
            id: 1,
            title: "Netflix-Clone using React JS ",
            imageSrc: "images/project1.png"
        },
        {
            id: 2,
            title: "Beats4U-Ecommerce website",
            imageSrc: "/images/project2.png"
        },
        {
            id: 3,
            title: "Olx-Clone using React JS",
            imageSrc: "/images/project3.png"
        }
    ]

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

        // Clean up function
        const cleanup = () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        }

        // Title reveal animation
        if (titleRef.current) {
            gsap.fromTo(
                titleRef.current,
                {
                    y: 100,
                    opacity: 0,
                }, {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            })
        }

        // Title line animation
        if (titleLineRef.current) {
            gsap.fromTo(
                titleLineRef.current,
                {
                    width: "0%",
                    opacity: 0,
                }, {
                width: "100%",
                opacity: 1,
                duration: 1.5,
                ease: "power3.inOut",
                delay: 0.3,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            })
        }

        // Section entrance effect 
        if (triggerRef.current) {
            gsap.fromTo(
                triggerRef.current, {
                    y: 100,
                    rotationX: 20,
                    opacity: 0,
                }, {
                    y: 0,
                    rotationX: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power2.out",
                    delay: 0.5,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                        toggleActions: "play none none reverse"
                    }
                }
            )
        }

        // Parallax effect for the entire section
        if (sectionRef.current) {
            gsap.fromTo(
                sectionRef.current,
                {
                    backgroundPosition: "50% 0%"
                }, {
                    backgroundPosition: "50% 100%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    }
                }
            )
        }

        // Horizontal scrolling
        if (triggerRef.current && horizontalRef.current) {
            const horizontalScroll = gsap.to(".panel", {
                xPercent: -100 * (projectImages.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: () => `+=${window.innerWidth * (projectImages.length * 0.6)}`,
                    pin: true,
                    scrub: 0.8,
                    snap: {
                        snapTo: 1 / (projectImages.length - 1),
                        duration: { min: 0.15, max: 0.25 },
                        delay: 0.05
                    },
                    invalidateOnRefresh: true,
                    anticipatePin: 1,
                }
            })

            // Image animations ffor each panel
            const panels = gsap.utils.toArray(".panel")
            panels.forEach((panel, i) => {
                const image = panel.querySelector(".project-image")
                const imageTitle = panel.querySelector(".project-title")

                if (image) {
                    // Create timeline for each panel
                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: panel,
                            containerAnimation: horizontalScroll,
                            start: "left right",
                            end: "right left",
                            scrub: true
                        }
                    })

                    // Enhanced 3d image animation with slope effect
                    tl.fromTo(image, 
                        { 
                            scale: 0.7, 
                            rotateX: 45, 
                            rotateY: -25, 
                            rotateZ: 10,
                            opacity: 0.6
                        }, 
                        { 
                            scale: 1, 
                            rotateX: 15, 
                            rotateY: -10, 
                            rotateZ: 2,
                            opacity: 1,
                            duration: 0.6,
                            ease: "power2.out"
                        }
                    )

                    // Title animation if it exists 
                    if (imageTitle) {
                        tl.fromTo(imageTitle, 
                            { y: 20, opacity: 0 }, 
                            { y: 0, opacity: 1, duration: 0.2 }, 
                            0.1
                        )
                    }
                }
            })
        }

        // Cleanup on component unmount
        return cleanup;

    }, [projectImages.length])

    return (
        <section
            ref={sectionRef}
            id="projects"
            className="relative py-20 bg-[#f6f6f6] overflow-hidden">

            {/* Section title */}
            <div className="container mx-auto px-4 mb-16 relative z-10">
                <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-black mb-4 opacity-0">
                    Featured Projects
                </h2>
                <div ref={titleLineRef} className="w-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto opacity-0"></div>
            </div>

            {/* Horizontal scroll section - FIXED */}
            <div ref={triggerRef} className="overflow-hidden">
                <div ref={horizontalRef} className="horizontal-section flex">
                    {projectImages.map((project) => (
                        <div key={project.id}
                            className="panel w-screen flex-shrink-0 relative flex items-center justify-center">

                            <div className="relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 max-w-4xl mx-auto">
                                <div className="project-container transform-gpu perspective-1000 group cursor-pointer">
                                    <img
                                        className="project-image w-full h-auto rounded-2xl object-cover max-h-[60vh] transform-gpu transition-transform duration-500 ease-out group-hover:scale-105"
                                        src={project.imageSrc}
                                        alt={`${project.title} project`} 
                                        style={{
                                            transformStyle: 'preserve-3d',
                                            transform: 'rotateX(15deg) rotateY(-10deg) rotateZ(2deg)',
                                            filter: 'drop-shadow(20px 20px 40px rgba(0,0,0,0.3))',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.transform = 'rotateX(8deg) rotateY(-5deg) rotateZ(1deg) scale(1.02)';
                                            e.target.style.filter = 'drop-shadow(25px 25px 50px rgba(0,0,0,0.4))';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform = 'rotateX(15deg) rotateY(-10deg) rotateZ(2deg)';
                                            e.target.style.filter = 'drop-shadow(20px 20px 40px rgba(0,0,0,0.3))';
                                        }}
                                    />
                                </div>

                                <h2 className="project-title flex items-center gap-3 text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-black mt-4 md:mt-6 z-50 text-nowrap hover:text-gray-400 transition-colors duration-300 cursor-pointer">
                                    {project.title}<SlShareAlt />
                                </h2>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
//da ni endha cheyane


export default ProjectSection
