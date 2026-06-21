"use client";

import { useEffect, useRef, useState } from "react";
import { config } from "@/lib/config";

export default function FeatureScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const totalFrames = config.featureSequence.totalFrames;

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];
    let hasError = false;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      // Pad to 3 digits, e.g. 000
      const indexStr = i.toString().padStart(3, "0");
      img.src = `${config.featureSequence.pathPattern}${indexStr}${config.featureSequence.extension}`;

      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setImages(loadedImages);
          setLoaded(true);
        }
      };
      img.onerror = () => {
        hasError = true;
        if (i === 0) { // If first frame fails, mark error
          setError(true);
        }
      };
      loadedImages.push(img);
    }
  }, [totalFrames]);

  // Handle Canvas Drawing
  useEffect(() => {
    if (!loaded || images.length === 0 || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const renderFrame = (frameIndex: number) => {
      if (!images[frameIndex]) return;
      const img = images[frameIndex];

      // Simulate object-fit: cover
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;

      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      } else {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const handleResize = () => {
      const parent = canvasRef.current?.parentElement;
      canvas.width = parent ? parent.clientWidth : document.documentElement.clientWidth / 2;
      canvas.height = window.innerHeight;
      // Re-draw current frame
      const scrollPos = window.scrollY;
      updateFrame(scrollPos);
    };

    const updateFrame = (scrollPos: number) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const containerTop = rect.top + window.scrollY;
      const containerHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Calculate how far we've scrolled within the container
      const scrollableDistance = containerHeight - windowHeight;
      let progress = (scrollPos - containerTop) / scrollableDistance;

      // Clamp between 0 and 1
      progress = Math.max(0, Math.min(1, progress));

      const frameIndex = Math.min(
        totalFrames - 1,
        Math.floor(progress * totalFrames)
      );

      requestAnimationFrame(() => renderFrame(frameIndex));
    };

    const handleScroll = () => {
      updateFrame(window.scrollY);
    };

    // Initial setup
    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loaded, images, totalFrames]);

  return (
    <div ref={containerRef} className="relative w-full h-[800vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex">
        {/* Left Side: Black Space for Text */}
        <div className="hidden md:block md:w-1/2 h-full bg-black"></div>

        {/* Right Side: Scrolly Canvas */}
        <div className="w-full md:w-1/2 h-full relative">
          {!loaded && !error && (
            <div className="absolute inset-0 flex items-center justify-center bg-black text-sm text-gray-400 font-medium z-10">
              Loading sequence...
            </div>
          )}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-sm text-red-500 font-medium z-10 p-6 text-center">
              <p>Could not load image sequence.</p>
              <p className="text-gray-500 mt-2">Please ensure {config.featureSequence.totalFrames} frames are placed in <br /><code>public{config.featureSequence.pathPattern}000{config.featureSequence.extension}</code></p>
            </div>
          )}
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
          />
        </div>
      </div>
    </div>
  );
}
