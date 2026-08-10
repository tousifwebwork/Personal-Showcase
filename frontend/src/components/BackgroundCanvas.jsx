import React, { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 300;
const FRAME_DIR = '/img-folder';

export default function BackgroundCanvas({ scrollProgress }) {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const animationFrameRef = useRef(null);

  const [loadedCount, setLoadedCount] = useState(0);

  // Format path: ezgif usually outputs 000 to 299 or 001 to 300.
  // Adjust starting index to match your actual filenames in /public!
const getFramePath = (index) => {
  // Add 1 because files start at img-001.jpg (1-indexed)
  const padded = String(index + 1).padStart(3, '0');
  return `${FRAME_DIR}/img-${padded}.jpg`;
};  

  const drawFrame = (index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const clampedIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
    const img = imagesRef.current[clampedIndex];

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = canvasWidth / canvasHeight;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasAspect > imgAspect) {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgAspect;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgAspect;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    drawFrame(Math.round(currentFrameRef.current));
  };

  useEffect(() => {
    targetFrameRef.current = scrollProgress * (TOTAL_FRAMES - 1);
  }, [scrollProgress]);

 useEffect(() => {
  // 1. Initialize canvas sizing first
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // 2. Clear out any previous instances to avoid array conflicts
  imagesRef.current = new Array(TOTAL_FRAMES);

  // 3. Preload all frames using the fixed name mapping
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = getFramePath(i);
    
    img.onload = () => {
      imagesRef.current[i] = img;
      setLoadedCount((prev) => prev + 1);
      
      // Force initial frame render as soon as the very first image loads
      if (i === 0) {
        drawFrame(0);
      }
    };

    img.onerror = () => {
      console.warn(`Missing image at: ${img.src}`);
      // Increment count anyway so progress percentage doesn't get stuck
      setLoadedCount((prev) => prev + 1);
    };
  }

  // 4. Tightened Lerp render loop
  const render = () => {
    const diff = targetFrameRef.current - currentFrameRef.current;
    
    // Smoothly step towards target frame based on scroll position
    if (Math.abs(diff) > 0.01) {
      currentFrameRef.current += diff * 0.2; // Slightly boosted speed for responsiveness
    } else {
      currentFrameRef.current = targetFrameRef.current;
    }

    // Always attempt to draw the frame matching current calculated scroll spot
    drawFrame(Math.round(currentFrameRef.current));
    
    animationFrameRef.current = requestAnimationFrame(render);
  };

  animationFrameRef.current = requestAnimationFrame(render);

  return () => {
    window.removeEventListener('resize', resizeCanvas);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  };
}, []);

  const progressPct = Math.min(100, Math.floor((loadedCount / TOTAL_FRAMES) * 100));

  return (
    <>
      <div  className={`fixed top-0 left-0 w-full h-1 bg-white/10 z-[9999] pointer-events-none transition-opacity duration-500 ${loadedCount >= TOTAL_FRAMES ? 'opacity-0' : 'opacity-100'  }`} >
        <div className="h-full bg-gradient-to-r from-orange-500 via-rose-600 to-amber-500 shadow-[0_0_12px_#ff5500] transition-all duration-150"  style={{ width: `${progressPct}%` }} />
      </div>

      <div className="fixed inset-0 w-screen h-screen -z-10 pointer-events-none bg-[#050505]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </>
  );
}