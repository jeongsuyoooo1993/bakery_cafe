import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { useContent } from '@/app/context/ContentContext';

const FONTS = {
  serif: "font-['ChosunCentennial',_'Times_New_Roman',_'Noto_Serif_KR',_serif]",
  sans: "font-['Lato',_'Noto_Sans_KR',_sans-serif]"
};

export const Hero = () => {
  const { heroImages } = useContent();
  const [activeSection, setActiveSection] = useState('about');
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const [isHeroMode, setIsHeroMode] = useState(true);
  const { scrollY } = useScroll();
  
  // Construct the cycle array from context data
  const heroCycleImages = [
    heroImages.about,
    heroImages.menu,
    heroImages.shop
  ];

  // Parallax effect for the image inside the sticky container
  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);
  
  // Removed vertical translation to prevent empty gap at the top
  // const y = useTransform(scrollY, [0, 1000], ['0%', '10%']); 

  useEffect(() => {
    const sections = ['about', 'menu', 'shop'];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, {
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0
    });

    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Monitor scroll for Hero Mode (at the very top)
  useEffect(() => {
    const updateHeroMode = (latest: number) => {
      setIsHeroMode(latest < 50);
    };
    const unsubscribe = scrollY.on("change", updateHeroMode);
    return () => unsubscribe();
  }, [scrollY]);

  // Cycle images only when in Hero Mode (idle at top)
  useEffect(() => {
    if (!isHeroMode) return;

    const interval = setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % heroCycleImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isHeroMode, heroCycleImages.length]);

  const currentImage = isHeroMode
    ? heroCycleImages[heroImageIndex]
    : (heroImages[activeSection as keyof typeof heroImages] || heroImages.about);

  return (
    <div className="lg:w-1/2 w-full h-[60vh] lg:h-screen lg:sticky lg:top-0 relative overflow-hidden z-10 bg-black">
      <div className="absolute inset-0 bg-black/10 z-10 bg-[rgba(200,117,51,0.05)]"></div>
      
      {/* Logo Overlay - hidden on mobile (Navigation shows logo there) */}
      <div className="hidden lg:block absolute top-12 left-12 z-20 pointer-events-none">
        <h1 className={`${FONTS.serif} text-[#ffffff] text-[52px] leading-none font-normal tracking-tight`}>
          소월
        </h1>
      </div>

      {/* Hero Image with Parallax */}
      <motion.div 
        style={{ scale }}
        className="w-full h-full relative"
      >
        <AnimatePresence mode="popLayout">
          <motion.img 
            key={currentImage}
            src={currentImage}
            alt="Hero Background" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full object-cover" 
          />
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
