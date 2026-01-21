import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FONTS = {
  serif: "font-['ChosunCentennial',_'Times_New_Roman',_'Noto_Serif_KR',_serif]",
  sans: "font-['Lato',_'Noto_Sans_KR',_sans-serif]"
};

export const Footer = () => {
  return (
    <footer id="shop" className="bg-black text-white p-12 lg:p-24 lg:pr-32 relative overflow-hidden">
        {/* Abstract Design Element */}
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-[#c57637]/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-12">
            <div className="space-y-8">
                <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                >
                    <h4 className={`${FONTS.sans} text-xs tracking-widest text-[#c57637] mb-4 uppercase font-bold`}>Visit Us</h4>
                    <p className={`text-lg leading-relaxed ${FONTS.serif} text-white`}>서울시 용산구 소월로 123-4<br />Sowol-ro, Yongsan-gu, Seoul</p>
                </motion.div>
                <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.1 }}
                >
                    <h4 className={`${FONTS.sans} text-xs tracking-widest text-[#c57637] mb-4 uppercase font-bold`}>Opening Hours</h4>
                    <p className={`text-lg leading-relaxed ${FONTS.serif} text-white`}>Tue - Sun<br />10:00 AM - 08:00 PM</p>
                </motion.div>
            </div>

            <div className="text-right flex flex-col justify-between items-end">
                <motion.div 
                   className={`[writing-mode:vertical-rl] h-32 text-white/50 text-sm tracking-widest ${FONTS.sans}`}
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.3 }}
                >
                    © 2026 SOWOL BAKERY
                </motion.div>
                
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 border-b border-white/30 pb-1 hover:border-white hover:text-[#c57637] transition-colors mt-8"
                >
                    <Link to="/admin" className="flex items-center gap-2">
                        <span className={`text-sm ${FONTS.sans}`}>Admin</span>
                        <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </motion.div>
            </div>
        </div>
    </footer>
  );
};
