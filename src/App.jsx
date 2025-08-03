import { useEffect } from 'react';
import { gsap } from 'gsap/gsap-core';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './Components/Header';
import HeroSection from './Components/HeroSection';
import CustomCursor from './Components/CustomCursor';
import About from './Components/About';
import ProjectSection from './Components/ProjectSection';
import Footer from './Components/Footer';
import ProgressBar from './Components/ProgressBar';
import Education from './Components/Education';
import SkillSection from './Components/SkillSection';
const App = () => {
  useEffect(() => {
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  // Refresh ScrollTrigger when the page is fully loaded
  ScrollTrigger.refresh();

  // Clean up ScrollTrigger on component unmount
  return () => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
}, []);

  return (
    <>
    <Header/>
    <HeroSection/>
    <CustomCursor/>
    <About/>
    <SkillSection/>
    <ProjectSection/>
    <Education/> 
    <ProgressBar/>
    <Footer/>
   
    </>
  )
}

export default App
