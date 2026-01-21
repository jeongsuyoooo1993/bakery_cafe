import { motion } from 'motion/react';

const FONTS = {
  serif: "font-['ChosunCentennial',_'Times_New_Roman',_'Noto_Serif_KR',_serif]",
  sans: "font-['Lato',_'Noto_Sans_KR',_sans-serif]"
};

export const Philosophy = () => {
  return (
    <section id="about" className="min-h-screen relative bg-white text-black flex flex-col justify-center items-center overflow-hidden py-24">
        
        {/* Main Composition Wrapper */}
        <div className="relative w-full max-w-[420px] mx-auto mt-24">
            
            {/* Layer 1: Black Text (Background Layer) */}
            {/* This text sits behind the image visually, but since the image is lower down, the top part is visible. */}
            <div className="absolute -top-32 left-0 w-full flex justify-center gap-12 z-0 h-[500px] pointer-events-none">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={`[writing-mode:vertical-rl] text-xl tracking-[0.3em] leading-none ${FONTS.serif} text-black flex items-start`}
                >
                   우리는 느림의 미학을 믿습니다.
                </motion.div>
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className={`[writing-mode:vertical-rl] text-xl tracking-[0.3em] leading-none ${FONTS.serif} text-black flex items-start mt-16`}
                >
                    시간이 빚어낸 빵의 온기
                </motion.div>
            </div>

            {/* Layer 2: Image Container (Clipped) */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full aspect-[3/4.5] rounded-t-[210px] overflow-hidden bg-[#f0f0f0]" 
            >
                <img 
                    src="https://images.unsplash.com/photo-1647168587041-ee346e60ad43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
                    alt="Warm Cafe Atmosphere with Baker"
                    className="w-full h-full object-cover opacity-90"
                />
                
                {/* Optional dark overlay to ensure white text pops if image is too bright */}
                <div className="absolute inset-0 bg-black/10 pointer-events-none" />

                {/* Layer 3: White Text (Inside Image Layer) */}
                {/* Positioned EXACTLY the same as Layer 1, but relative to this container. */}
                {/* Since this container starts at y=0 relative to wrapper, and text starts at -top-32, we match that. */}
                <div className="absolute -top-32 left-0 w-full flex justify-center gap-12 h-[500px] pointer-events-none">
                     <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className={`[writing-mode:vertical-rl] text-xl tracking-[0.3em] leading-none ${FONTS.serif} text-white flex items-start`}
                    >
                       우리는 느림의 미학을 믿습니다.
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className={`[writing-mode:vertical-rl] text-xl tracking-[0.3em] leading-none ${FONTS.serif} text-white flex items-start mt-16`}
                    >
                        시간이 빚어낸 빵의 온기
                    </motion.div>
                </div>
            </motion.div>
        </div>

    </section>
  );
};
