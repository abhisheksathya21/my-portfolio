import  { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ProgressBar = () => {
  const progressBarRef = useRef(null);
  const progressFillRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(progressFillRef.current, {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
        onUpdate:(self)=>{
            //you can add additional effects on progress
            const progress=self.progress.toFixed(2)

            //change color based on progrss
             if (progress > 0.75) {
        gsap.to(progressFillRef.current, { backgroundColor: "#7E22CE", duration: 0.5 });
      } else if (progress > 0.5) {
        gsap.to(progressFillRef.current, { backgroundColor: "#A855F7", duration: 0.5 });
      } else if (progress > 0.1) {
        gsap.to(progressFillRef.current, { backgroundColor: "#B53389", duration: 0.5 });
      } else {
        gsap.to(progressFillRef.current, { backgroundColor: "#C54BBC", duration: 0.5 });
      }
        }
      },
    });
    return()=>{
        //cleanup up scrolltrigger
        ScrollTrigger.getAll().forEach((trigger)=>{
            if(trigger.vars.trigger===document.body){
                trigger.kill()
            }
        })

    }
  }, []);

  return (
    <div
      ref={progressBarRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "5px",
        backgroundColor: "#ddd",
        zIndex: 9999,
      }}
    >
      <div
        ref={progressFillRef}
        style={{
          width: "0%",
          height: "100%",
          backgroundColor: "#007bff",
        }}
      ></div>
    </div>
  );
};

export default ProgressBar;
