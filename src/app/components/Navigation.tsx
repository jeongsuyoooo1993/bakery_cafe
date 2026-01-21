import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X } from 'lucide-react';

const FONTS = {
  serif: "font-['ChosunCentennial',_'Times_New_Roman',_'Noto_Serif_KR',_serif]",
  sans: "font-['Lato',_'Noto_Sans_KR',_sans-serif]"
};

export const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Navigation (Right Sidebar) */}
      <nav className="hidden lg:flex fixed top-0 right-0 h-screen w-24 flex-col justify-between items-center py-12 z-50 bg-[#C87533] text-white">
        
        {/* Top Space */}
        <div className="h-10"></div>

        {/* Vertical Text "BAKERY CAFE" */}
        <div className="flex-1 flex items-center justify-center">
             <div className={`[writing-mode:vertical-rl] text-lg tracking-[0.4em] ${FONTS.serif} leading-none text-center`}>
                BAKERY CAFE
             </div>
        </div>

        {/* Bottom Links */}
        <div className={`flex flex-col gap-6 items-center text-sm tracking-widest ${FONTS.sans} font-normal w-full mb-8 text-[#ffffff]`}>
            <a href="#about" className="text-[#ffffff] hover:text-white/70 transition-colors">ABOUT</a>
            <a href="#menu" className="text-[#ffffff] hover:text-white/70 transition-colors">MENU</a>
            <a href="#shop" className="text-[#ffffff] hover:text-white/70 transition-colors">SHOP</a>
        </div>
      </nav>

      {/* Mobile Navigation Header */}
      <nav className="lg:hidden fixed top-0 w-full p-6 flex justify-between items-center z-50 text-white mix-blend-difference">
        <span className={`${FONTS.serif} font-bold text-xl`}>소월</span>
        <button onClick={() => setMobileMenuOpen(true)} className="space-y-1.5 p-2">
          <span className="block w-6 h-0.5 bg-white"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#E8E6E1] z-[60] flex flex-col items-center justify-center p-8 text-black"
          >
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2"
            >
              <X className="w-8 h-8 text-[#C87533]" />
            </button>
            
            <div className="flex flex-col gap-8 text-center">
               {['About', 'Menu', 'Shop'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl ${FONTS.serif} tracking-widest uppercase text-[#C87533] hover:opacity-70 transition-opacity`}
                >
                  {item}
                </a>
              ))}
            </div>
            
             <div className="absolute bottom-12 flex flex-col items-center gap-4">
                <span className={`${FONTS.sans} text-xs tracking-widest text-[#C87533]`}>BAKERY CAFE</span>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
