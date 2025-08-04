import { motion, AnimatePresence } from "framer-motion"
import { FiGithub, FiLinkedin, FiInstagram, FiTwitter, FiMenu, FiX, FiUser } from "react-icons/fi"
import { useState } from "react"


const Header = () => {

    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    //setting up contact form
    const [contactFormOpen, setcontactFormOpen] = useState(false);

    const openContactForm = () => setcontactFormOpen(true);
    const closeContactForm = () => setcontactFormOpen(false);


    return (
        <header className="absolute w-full z-50 transition-all duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
                {/*logo and Name */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 100,
                        damping: 25,
                        delay: 0.3,
                        duration: 1.2,

                    }}
                    className="flex items-center">
                    <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 
                     flex items-center justify-center font-bold text-xl mr-3 text-white shadow-lg">
                        <FiUser /></div>
                    <span className="text-xl font-bold bg-gradient-to-r from-white via-[#f8fafc] to-[#e2e8f0] bg-clip-text text-transparent drop-shadow-lg">Abhishek</span>
                </motion.div>
                {/*Desktop Navigation*/}
                <nav className="lg:flex hidden space-x-8">
                    {[
                        { label: "Home", href: "#home" },
                        { label: "About", href: "#about" },
                        { label: "Skills", href: "#skills" },
                        { label: "Projects", href: "#projects" },
                        { label: "Education", href: "#education" },
                    ].map((item, index) => (
                        <motion.a
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 20,
                                delay: 0.7 + index * 0.2,

                            }}
                            key={item.label} className="relative text-white hover:text-[#a1a8b0] font-medium transition-colors duration-300 group drop-shadow-lg" href={item.href}>
                            {item.label}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300 shadow-lg"></span>
                        </motion.a>
                    ))}
                </nav>
                {/*Social media icons*/}
                <div className="md:flex hidden items-center space-x-4">
                    <motion.a
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3, duration: 0.8 }}
                        className="text-white hover:text-[#a1a8b0] transition-colors duration-300 drop-shadow-lg"
                        target="_blank"
                        href="https://github.com/abhisheksathya21">
                        <FiGithub className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3, duration: 0.8 }}
                        className="text-white hover:text-[#a1a8b0] transition-colors duration-300 drop-shadow-lg" 
                        target="_blank"
                        href="https://www.linkedin.com/in/abhishek-p-a7669b246/">
                        <FiLinkedin className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3, duration: 0.8 }}
                        className="text-white hover:text-[#a1a8b0] transition-colors duration-300 drop-shadow-lg" 
                        target="_blank"
                        href="https://www.instagram.com/mnuveee/">
                        <FiInstagram className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3, duration: 0.8 }}
                        className="text-white hover:text-[#a1a8b0] transition-colors duration-300 drop-shadow-lg" 
                        target="_blank"
                        href="#">
                        <FiTwitter className="w-5 h-5" />
                    </motion.a>
                    {/* Hire me button */}
                    <motion.button
                        onClick={openContactForm}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            delay: 1.6,
                            duration: 0.8,
                            type: "spring",
                            stiffness: 100,
                            damping: 15
                        }}

                        className="ml-4 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold 
                                 hover:bg-white/20 hover:border-white/30 hover:shadow-xl
                                 transition-all duration-500 shadow-lg">
                        Contact Me
                    </motion.button>
                </div>


                {/*Mobile Menu Button*/}
                <div className="md:hidden flex items-center">
                    <motion.button
                        whileTap={{ scale: 0.7 }}

                        onClick={toggleMenu} className="text-white drop-shadow-lg">
                        {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
                    </motion.button>
                </div>

            </div>

            {/* Mobile Menu */}
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{
                    opacity: isOpen ? 1 : 0,
                    height: isOpen ? "auto" : 0
                }}
                transition={{ duration: 0.5 }}
                className="md:hidden overflow-hidden bg-black/20 backdrop-blur-md border-b border-white/10 shadow-xl px-4 py-5 space-y-5">

                <nav className="flex flex-col space-y-3">
                    {[
                        { label: "Home", href: "#home" },
                        { label: "About", href: "#about" },
                        { label: "Skills", href: "#skills" },
                        { label: "Projects", href: "#projects" },
                        { label: "Education", href: "#education" },
                        { label: "Contact", href: "#contact" },
                    ].map((item) => (
                        <a
                            onClick={toggleMenu}
                            className="text-white hover:text-[#a1a8b0] font-medium py-2 transition-colors duration-300 drop-shadow-lg"
                            href={item.href}
                            key={item.label}
                        >
                            {item.label}
                        </a>
                    ))}

                </nav>
                <div className="pt-4 border-t border-white/10">
                    <div className="flex space-x-5">
                        <a 
                        target="_blank"
                        href="https://github.com/abhisheksathya21"
                        className="text-white hover:text-[#a1a8b0] transition-colors duration-300">
                            <FiGithub className="h-5 w-5" />
                        </a>
                        <a 
                        target="_blank"
                        href="https://www.linkedin.com/in/abhishek-p-a7669b246/"
                        className="text-white hover:text-[#a1a8b0] transition-colors duration-300">
                            <FiLinkedin className="h-5 w-5" />
                        </a>
                        <a 
                        target="_blank"
                        href="https://www.instagram.com/mnuveee/"
                        className="text-white hover:text-[#a1a8b0] transition-colors duration-300">
                            <FiInstagram className="h-5 w-5" />
                        </a>
                        <a 
                        target="_blank"
                        href=""
                        className="text-white hover:text-[#a1a8b0] transition-colors duration-300">
                            <FiTwitter className="h-5 w-5" />
                        </a>
                    </div>
                    <button onClick={() => {
                        toggleMenu()
                        openContactForm()
                    }}
                        className="mt-4 block w-full px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 font-bold text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300 shadow-lg">
                        Contact Me
                    </button>

                </div>
            </motion.div>
            <AnimatePresence>
                {/* Contact form */}

                {contactFormOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 30 }}
                            transition={{
                                type: "spring",
                                damping: 30,
                                stiffness: 200,
                                duration: 0.8
                            }}

                            className="bg-black/40 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl w-full max-w-md p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h1 className="text-2xl font-bold text-white drop-shadow-lg">Get In Touch</h1>
                                <button onClick={closeContactForm}><FiX className="w-5 h-5 text-white hover:text-[#a1a8b0] transition-colors duration-300 font-extrabold" /></button>
                            </div>
                            {/* Input Form*/}
                            <form action="" className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-white mb-1 drop-shadow-lg">
                                        Name
                                    </label>
                                    <input type="text" id="name" placeholder="Your Name" className="w-full px-4 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-white/50 bg-white/10 backdrop-blur-sm text-white placeholder-[#a1a8b0] shadow-lg" />
                                </div> <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-white mb-1 drop-shadow-lg">
                                        Email
                                    </label>
                                    <input type="email" id="email" placeholder="Your Email" className="w-full px-4 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-white/50 bg-white/10 backdrop-blur-sm text-white placeholder-[#a1a8b0] shadow-lg" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-white mb-1 drop-shadow-lg">
                                        Message
                                    </label>
                                    <textarea rows="4" id="message" placeholder="How can we help you" className="w-full px-4 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-white/50 bg-white/10 backdrop-blur-sm text-white placeholder-[#a1a8b0] shadow-lg" />
                                </div>

                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="w-full px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 
                                            hover:bg-white/30 hover:border-white/40 text-white font-bold
                                            transition-all duration-300 rounded-lg shadow-xl hover:shadow-2xl">
                                    Send Message

                                </motion.button>

                            </form>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </header>
    )
}

export default Header