"use client";

import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 80;
const SCROLL_HEIGHT = 4000;

export default function ScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loadedFrames, setLoadedFrames] = useState(0);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Preload Images
  useEffect(() => {
    let loaded = 0;
    const loadedImages: HTMLImageElement[] = [];

    const loadFrame = (index: number) => {
      const img = new Image();
      // Filename format: Apartment_building_rooftop_new1_000.jpg
      const paddedIndex = index.toString().padStart(3, "0");
      img.src = `/frames/Apartment_building_rooftop_new1_${paddedIndex}.jpg`;
      img.onload = () => {
        loaded++;
        loadedImages[index] = img;
        setLoadedFrames(loaded);
        if (loaded === FRAME_COUNT) {
          setImages(loadedImages);
          setTimeout(() => setIsLoaded(true), 500);
        }
      };
      // fallback in case of load error to not hang the app
      img.onerror = () => {
        loaded++;
        loadedImages[index] = img; // Could be a broken image or fallback
        setLoadedFrames(loaded);
        if (loaded === FRAME_COUNT) {
          setImages(loadedImages);
          setTimeout(() => setIsLoaded(true), 500);
        }
      }
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      loadFrame(i);
    }
  }, []);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize(); // Init
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle Scroll and Draw
  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const renderCanvas = () => {
      // Current Scroll Position
      const scrollTop = window.scrollY;
      
      // We animate over the first SCROLL_HEIGHT pixels
      const scrollFraction = Math.max(0, Math.min(1, scrollTop / SCROLL_HEIGHT));
      
      // Figure out frame index
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(scrollFraction * FRAME_COUNT)
      );

      const img = images[frameIndex];

      if (img && img.width > 0) {
        // Ensure canvas dimensions match logic
        if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        }

        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let offsetX = 0;
        let offsetY = 0;

        // "object-fit: cover" logic for canvas
        if (canvasRatio > imgRatio) {
          drawHeight = canvas.width / imgRatio;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          offsetX = (canvas.width - drawWidth) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }

      animationFrameId = requestAnimationFrame(renderCanvas);
    };

    // Render immediately instead of waiting for next cycle
    renderCanvas();

    return () => cancelAnimationFrame(animationFrameId);
  }, [isLoaded, images, windowSize]);

  const progressPercent = Math.round((loadedFrames / FRAME_COUNT) * 100);

  return (
    <>
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-dark transition-opacity duration-1000 ${
          isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="text-secondary-amber mb-4 tracking-widest uppercase text-sm font-medium">
          Loading Simulation
        </div>
        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-gold transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="text-primary-gold mt-4 font-light">{progressPercent}%</div>
      </div>

      <div className="fixed inset-0 -z-20 overflow-hidden bg-bg-dark">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </>
  );
}
