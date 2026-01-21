import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const PhilosophySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgWrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Text Animation
      const texts = textRef.current?.children;
      if (texts) {
        gsap.from(texts, {
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        });
      }

      // Image Reveal Scale
      gsap.to(imgRef.current, {
        scale: 1.0,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: imgWrapperRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
        }
      });

      // Blob Morphing
      gsap.to(imgWrapperRef.current, {
        borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="min-h-screen flex items-center justify-center p-12 lg:p-24 relative lg:pr-32">
      <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-24 items-start w-full max-w-xl mx-auto">
        
        {/* Vertical Text Area */}
        <div 
          ref={textRef}
          className="h-96 text-right leading-loose text-lg lg:text-xl text-[#000000]/80"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}
        >
          <p className="mb-8 font-['Noto_Serif_KR'] font-medium">시간이 빚어낸 빵의 온기</p>
          <p className="font-['Noto_Sans_KR'] font-light">우리는 느림의 미학을 믿습니다.</p>
          <p className="font-['Noto_Sans_KR'] font-light">자연에서 온 재료가</p>
          <p className="font-['Noto_Sans_KR'] font-light">가장 맛있는 순간이 될 때까지.</p>
        </div>

        {/* Intro Image with Organic Mask */}
        <div className="flex-1 w-full relative group">
          <div 
            ref={imgWrapperRef}
            className="overflow-hidden aspect-[4/5]"
            style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}
          >
            <img 
              ref={imgRef}
              src="https://images.unsplash.com/photo-1641394535269-dbea1fa94ff1?q=80&w=2672&auto=format&fit=crop" 
              alt="Baker's Hands" 
              className="w-full h-full object-cover transform scale-125"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 font-['Lato'] text-xs tracking-widest text-[#c57637] font-bold">
            EST. 2024
          </div>
        </div>
      </div>
    </section>
  );
};
