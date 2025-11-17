import React, { useEffect, useRef, useState } from "react";
import CanvasImg from "./CanvasImg.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Canvas = ({ details, disableScroll = false }) => {
  const { startIndex, numImages, duration, size, top, left, zIndex } = details;
  const [index, setIndex] = useState(startIndex);
  const canvasRef = useRef(null);
  const tweenObj = useRef({ value: startIndex });

  
  useGSAP(() => {
    gsap.to(tweenObj.current, {
      value: startIndex + numImages - 1,
      duration,
      ease: "linear",
      repeat: -1,
      onUpdate: () => setIndex(Math.round(tweenObj.current.value)),
    });
  }, []);

 
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = CanvasImg[index];

    const scale = window.devicePixelRatio || 1;

    img.onload = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

    
      if (canvas.parentElement) {
        const locoTransform = canvas.parentElement.style.transform;
        if (locoTransform) {
          canvas.style.transform = locoTransform;
        }
      }
    };
  }, [index]);

  useEffect(() => {
    const resetCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      canvas.style.transform = "";

    
      if (canvas.parentElement) {
        canvas.parentElement.style.transform = "";
      }

      gsap.to(canvas, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    window.addEventListener("reset-all-canvas", resetCanvas);
    return () => window.removeEventListener("reset-all-canvas", resetCanvas);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      {...(!disableScroll && {
        "data-scroll": true,

        "data-scroll-speed": Math.random().toFixed(1),
      })}
      style={{
        width: size,
        height: size,
        position: "absolute",
        top,
        left,
        zIndex,
        pointerEvents: "none",
        willChange: "transform",
      }}
    />
  );
};

export default Canvas;

