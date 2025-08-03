import { useRef, useEffect } from "react";
import { gsap } from "gsap";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorBorderRef = useRef(null);

  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches;

  if (isMobile) return null;

  useEffect(() => {
  const cursor = cursorRef.current;
  const cursorBorder = cursorBorderRef.current;

  // Center alignment
  gsap.set([cursor, cursorBorder], {
    xPercent: -50,
    yPercent: -50,
  });

  // Quick follow
  const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3.out" });
  const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3.out" });

  const xToBorder = gsap.quickTo(cursorBorder, "x", { duration: 0.4, ease: "power3.out" });
  const yToBorder = gsap.quickTo(cursorBorder, "y", { duration: 0.4, ease: "power3.out" });

  const handleMouseMove = (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
    xToBorder(e.clientX);
    yToBorder(e.clientY);
  };

  const handleMouseDown = () => {
    gsap.to(cursorBorder, {
      scale: 0.8,
      duration: 0.1,
      ease: "power1.out",
    });
  };

  const handleMouseUp = () => {
    gsap.to(cursorBorder, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out",
    });
  };

  // Hover animations
  const handleMouseEnter = () => {
    gsap.to(cursorBorder, {
      scale: 1.5,
      borderColor: "#00ffff", // Change color if you want
      duration: 0.2,
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cursorBorder, {
      scale: 1,
      borderColor: "#ffffff",
      duration: 0.2,
    });
  };

  const interactiveElements = document.querySelectorAll(
    "button, a, input, textarea, .cursor-hover"
  );

  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mouseleave", handleMouseLeave);
  });

  window.addEventListener("mousemove", handleMouseMove);
  window.addEventListener("mousedown", handleMouseDown);
  window.addEventListener("mouseup", handleMouseUp);

  return () => {
    interactiveElements.forEach((el) => {
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mouseleave", handleMouseLeave);
    });

    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("mousedown", handleMouseDown);
    window.removeEventListener("mouseup", handleMouseUp);
  };
}, []);


  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-[10px] h-[10px] bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
      />
      <div
        ref={cursorBorderRef}
        className="fixed top-0 left-0 w-[30px] h-[30px] border-2 border-white rounded-full pointer-events-none z-[9998] mix-blend-difference opacity-70"
      />
    </>
  );
};

export default CustomCursor;
