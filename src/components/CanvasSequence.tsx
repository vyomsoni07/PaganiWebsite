"use client";

import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef } from "react";

// The total frames expected for the sequence
const TOTAL_FRAMES = 111;
const TOTAL_FRAMES2 = 123;
const TOTAL_ALL_FRAMES = TOTAL_FRAMES + TOTAL_FRAMES2; // 234 total

export default function CanvasSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Keep arrays of images in refs so we don't trigger React re-renders while scrolling
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);

  // We track the scroll progress over the entire parent container which corresponds to our scroll sections
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0 to 1) to frame index covering ALL frames from both sequences
  const currentFrame = useTransform(scrollYProgress, [0, 1], [0, TOTAL_ALL_FRAMES - 1]);

  // A standalone drawing function we can call on frame change or resize
  const renderFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const images = imagesRef.current;
    if (images.length > 0 && images[frameIndex]) {
      // If we have actual images, draw the image
      // Assuming images are 16:9, calculate aspect ratio fitting
      const img = images[frameIndex];
      const scale = Math.max(w / img.width, h / img.height);
      const x = (w / 2) - (img.width / 2) * scale;
      const y = (h / 2) - (img.height / 2) * scale;
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    } else {
      // Fallback: draw a procedural "car" disassembling logic
      drawProceduralCar(ctx, frameIndex, w, h);
    }
  };

  // Directly hook into Framer Motion without React State
  useMotionValueEvent(currentFrame, "change", (latestVal) => {
    const nextFrame = Math.floor(latestVal);
    if (nextFrame !== currentFrameRef.current) {
      currentFrameRef.current = nextFrame;
      renderFrame(nextFrame);
    }
  });

  // Initialize Canvas and/or Image Loading
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.onload = () => {
        // As soon as the very first image finishes loading, draw it so the canvas
        // is never black on page load/refresh.
        if (i === 1) {
          imagesRef.current = loadedImages;
          renderFrame(currentFrameRef.current);
        }
      };
      img.src = `/assets/sequence/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
      loadedImages.push(img);
    }

    for (let i = 1; i <= TOTAL_FRAMES2; i++) {
      const img = new Image();
      img.src = `/assets/sequence2/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
      loadedImages.push(img);
    }

    imagesRef.current = loadedImages;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Handle Responsive resizing of the canvas based on window ONLY ON RESIZE
    const updateCanvasSize = () => {
      // Need real pixel size here for sharp rendering
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(currentFrameRef.current);
    };

    window.addEventListener("resize", updateCanvasSize);
    updateCanvasSize(); // Initial setup

    return () => window.removeEventListener("resize", updateCanvasSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const drawProceduralCar = (ctx: CanvasRenderingContext2D, f: number, w: number, h: number) => {
    const cx = w / 2;
    const cy = h / 2;
    const progress = f / (TOTAL_FRAMES - 1); // 0 to 1

    // Let's create an exploded diagram effect based on scroll progress
    let expansion = 0;
    if (progress > 0.15 && progress <= 0.85) {
      const localProgress = (progress - 0.15) / 0.70;
      expansion = Math.sin(localProgress * Math.PI);
    }

    const carWidth = Math.min(w * 0.4, 600);
    const carHeight = carWidth * 0.3;

    ctx.save();
    ctx.translate(cx, cy);

    ctx.strokeStyle = '#D6D6D6';
    ctx.lineWidth = 2;

    // 1. Chassis
    ctx.beginPath();
    ctx.rect(-carWidth * 0.25, -carHeight * 0.2, carWidth * 0.5, carHeight * 0.4);
    ctx.fillStyle = '#111214';
    ctx.fill();
    ctx.stroke();

    // 2. Front 
    const frontOffset = expansion * 200;
    ctx.beginPath();
    ctx.moveTo(-carWidth * 0.25 - frontOffset, -carHeight * 0.1 - frontOffset * 0.2);
    ctx.lineTo(-carWidth * 0.5 - frontOffset, 0 - frontOffset * 0.2);
    ctx.lineTo(-carWidth * 0.25 - frontOffset, carHeight * 0.3 - frontOffset * 0.2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fill();
    ctx.stroke();

    // 3. Rear 
    const rearOffset = expansion * 250;
    ctx.beginPath();
    ctx.moveTo(carWidth * 0.25 + rearOffset, -carHeight * 0.2 - rearOffset * 0.4);
    ctx.lineTo(carWidth * 0.45 + rearOffset, -carHeight * 0.4 - rearOffset * 0.4);
    ctx.lineTo(carWidth * 0.5 + rearOffset, 0 - rearOffset * 0.4);
    ctx.lineTo(carWidth * 0.25 + rearOffset, carHeight * 0.3 - rearOffset * 0.4);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fill();
    ctx.stroke();

    // 4. Engine 
    const engineOffset = expansion * 100;
    ctx.beginPath();
    ctx.rect(0, -carHeight * 0.3 - engineOffset, carWidth * 0.2, carHeight * 0.2);
    if (progress > 0.4 && progress < 0.65) {
      ctx.shadowColor = '#8C6B3F';
      ctx.shadowBlur = 20;
      ctx.strokeStyle = '#C9A56A';
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // 5. Wheels 
    const wheelOffset = expansion * 150;
    ctx.beginPath();
    ctx.arc(-carWidth * 0.35 - wheelOffset * 0.2, carHeight * 0.1 + wheelOffset, carHeight * 0.3, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(carWidth * 0.35 + wheelOffset * 0.2, carHeight * 0.1 + wheelOffset, carHeight * 0.3, 0, Math.PI * 2);
    ctx.stroke();

    // 6. Suspension 
    if (expansion > 0) {
      ctx.beginPath();
      ctx.moveTo(-carWidth * 0.25, carHeight * 0.1);
      ctx.lineTo(-carWidth * 0.35 - wheelOffset * 0.2, carHeight * 0.1 + wheelOffset);
      ctx.strokeStyle = 'rgba(214, 214, 214, 0.3)';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(carWidth * 0.25, carHeight * 0.1);
      ctx.lineTo(carWidth * 0.35 + wheelOffset * 0.2, carHeight * 0.1 + wheelOffset);
      ctx.stroke();
    }

    ctx.fillStyle = '#8C6B3F';
    ctx.font = '16px monospace';
    ctx.fillText(`FRAME: ${f} / ${TOTAL_FRAMES}`, -40, carHeight * 1.5);
    ctx.fillText(`PHASE: ${progress < 0.15 ? "HERO" : progress < 0.4 ? "BODY EXPLODE" : progress < 0.65 ? "ENGINE REVEAL" : progress < 0.85 ? "AERO/SUSPENSION" : "REASSEMBLY"}`, -80, carHeight * 1.5 + 24);

    ctx.restore();
  };

  return (
    <div ref={containerRef} className="relative w-full h-[500vh]">
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-pagani-bg bg-radial-glow">
        <canvas ref={canvasRef} className="w-full h-full object-cover" />
      </div>
    </div>
  );
}
