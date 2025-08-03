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
                    <div className="h-10 w-10 rounded-xl 
                     flex items-center justify-center  font-bold text-xl mr-3">
                        <FiUser /></div>
                    <span className="text-xl font-bold bg-gradient-to-r from-[#6d5b84] to-[#aa9cbd] bg-clip-text text-transparent">Abhishek</span>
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
                            key={item.label} className="relative text-gray-200 dark:text-gray-200 hover:violet-600 dark:hover:text-violet-200 font-medium transtion-colors duration-300 group" href={item.href}>
                            {item.label}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-400 group-hover:w-full transition-all duration-300"></span>
                        </motion.a>
                    ))}
                </nav>
                {/*Social media icons*/}
                <div className="md:flex hidden items-center space-x-4">
                    <motion.a
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3, duration: 0.8 }}
                        className="text-grey-200 dark:text-gray-300 hover:text-pink-400 dark:hover:text-violet-400 transition-colors duration-300"
                        target="_blank"
                        href="https://github.com/abhisheksathya21">
                        <FiGithub className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3, duration: 0.8 }}
                        className="text-grey-200 dark:text-gray-300 hover:text-pink-400 dark:hover:text-violet-400 transition-colors duration-300" 
                        target="_blank"
                        href="https://www.linkedin.com/in/abhishek-p-a7669b246/">
                        <FiLinkedin className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3, duration: 0.8 }}
                        className="text-grey-200 dark:text-gray-300 hover:text-pink-400 dark:hover:text-violet-400 transition-colors duration-300" 
                        target="_blank"
                        href="https://www.instagram.com/mnuveee/">
                        <FiInstagram className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.3, duration: 0.8 }}
                        className="text-grey-200 dark:text-gray-300 hover:text-pink-400 dark:hover:text-violet-400 transition-colors duration-300" 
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

                        className="ml-4 px-4 py-2 rounded-xl bg-gradient-to-r
  from-[#2c0735] to-[#1a0933] text-white font-bold 
  hover:from-[#3a0b46] hover:to-[#220940] hover:text-white
  transition-all duration-500">
                        Contact Me
                    </motion.button>
                </div>


                {/*Mobile Menu Button*/}
                <div className="md:hidden flex items-center">
                    <motion.button
                        whileTap={{ scale: 0.7 }}

                        onClick={toggleMenu} className="text-gray-300">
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
                className="md:hidden overflow-hidden bg-white dark:bg-gray-900 shadow-lg px-4 py-5 space-y-5">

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
                            className="text-gray-300 font-medium py-2"
                            href={item.href}
                            key={item.label}
                        >
                            {item.label}
                        </a>
                    ))}

                </nav>
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex space-x-5">
                        <a 
                        target="_blank"
                        href="https://github.com/abhisheksathya21">
                            <FiGithub className="h-5 w-5 text-gray-300" />
                        </a>
                        <a 
                        target="_blank"
                        href="https://www.linkedin.com/in/abhishek-p-a7669b246/">
                            <FiLinkedin className="h-5 w-5 text-gray-300" />
                        </a>
                        <a 
                        target="_blank"
                        href="https://www.instagram.com/mnuveee/">
                            <FiInstagram className="h-5 w-5 text-gray-300" />
                        </a>
                        <a 
                        target="_blank"
                        href="">
                            <FiTwitter className="h-5 w-5 text-gray-300" />
                        </a>
                    </div>
                    <button onClick={() => {
                        toggleMenu()
                        openContactForm()
                    }}
                        className="mt-4 block w-full px-4 py-2 rounded-lg bg-gradient-to-r from-[#2c0735] to-[#1a0933] font-bold">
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
                        className="fixed inset-0 bg-black/50 background-blur-sm z-50 flex items-center justify-center p-4" >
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

                            className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h1 className="text-2xl font-bold text-gray-300">Get In Touch</h1>
                                <button onClick={closeContactForm}><FiX className="w-5 h-5 text-gray-300 font-extrabold" /></button>
                            </div>
                            {/* Input Form*/}
                            <form action="" className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                                        Name
                                    </label>
                                    <input type="text" id="name" placeholder="Your Name" className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-gray-700" />
                                </div> <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                                        Email
                                    </label>
                                    <input type="email" id="email" placeholder="Your Email" className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-gray-700" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                                        Message
                                    </label>
                                    <textarea rows="4" id="message" placeholder="How can we help you" className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-gray-700" />
                                </div>

                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="w-full px-4 py-2 bg-gradient-to-r  
                                            from-[#2c0735] to-[#1a0933] 
                                            hover:from-[#3a0b46] hover:to-[#220940] 
                                            transition-all duration-300 rounded-lg shadow-md hover:shadow-lg hover:shadow-violet-600/50">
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
