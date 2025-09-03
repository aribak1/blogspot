import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const AnimatedSubtitle = ({ text = "DESTINATIONS" }) => {
  const textRef = useRef(null);

  useEffect(() => {
    const paths = textRef.current.querySelectorAll("path");

    paths.forEach((path, i) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        delay: i * 0.3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    });
  }, []);

  return (
    <div
      style={{ width: "100%", textAlign: "center" }}
      className="flex justify-center items-center"
    >
      <svg
        ref={textRef}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 200"
        style={{ width: "full", maxWidth: "800px" }}
      >
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize="100"
          fontFamily="Arial, sans-serif"
          stroke="#ffffff"
          strokeWidth="2"
          fill="transparent"
        >
          {text}
        </text>
      </svg>
    </div>
  );
};

export default AnimatedSubtitle;
