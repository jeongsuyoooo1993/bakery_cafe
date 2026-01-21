import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const HeroPanel = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        scale: 1.1,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="lg:w-1/2 w-full h-[60vh] lg:h-screen lg:sticky lg:top-0 relative overflow-hidden z-10"
    >
      <div className="absolute inset-0 bg-black/10 z-10"></div>
      
      <img 
        ref={imageRef}
        src="https://images.unsplash.com/photo-1648836485168-546b56180061?q=80&w=2526&auto=format&fit=crop" 
        alt="Artisanal Bakery Atmosphere" 
        className="w-full h-full object-cover transform scale-100" // Initial scale handled by GSAP or CSS
        style={{ transform: 'scale(1.2)' }} // Start slightly zoomed in for the effect
      />
      
      <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-white mix-blend-difference text-center">
        <h1 className="text-6xl lg:text-8xl font-normal tracking-tighter mb-4 font-['Noto_Serif_KR']">소월</h1>
        <div className="w-12 h-px bg-white/60 mb-4"></div>
        <p className="text-sm tracking-[0.2em] font-['Lato'] uppercase opacity-90 font-bold">Artisanal Bakery's Coffee</p>
      </div>
    </div>
  );
};
