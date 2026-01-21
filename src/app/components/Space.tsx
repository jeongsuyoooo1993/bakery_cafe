import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isMonday } from 'date-fns';

const FONTS = {
  serif: "font-['ChosunCentennial',_'Times_New_Roman',_'Noto_Serif_KR',_serif]",
  sans: "font-['Lato',_'Noto_Sans_KR',_sans-serif]"
};

export const Space = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  // Calendar Logic
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd
  });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <section id="space" className="relative bg-white">
      <div id="shop" ref={containerRef} className="relative py-24 px-4 lg:px-16" style={{ position: 'relative' }}>
        <div className="mb-20 pl-4 border-l-2 border-[#c57637]">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`text-4xl lg:text-5xl font-bold mb-4 ${FONTS.serif} text-black`}
          >
            The Shop
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className={`text-xs ${FONTS.sans} text-[#abb8c3] tracking-wider font-bold`}
          >
            MONTHLY SCHEDULE
          </motion.p>
        </div>

        <div className="relative w-full h-[75vh] overflow-hidden rounded-sm">
          <motion.div 
            style={{ y }}
            className="w-full h-[120%] -mt-[10%]"
          >
          <img 
            src="https://images.unsplash.com/photo-1760623139024-55601a6eb2c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2547" 
            alt="Cafe Interior" 
            className="w-full h-full object-cover" 
          />
        </motion.div>
        
        <div className="absolute inset-0 bg-white flex flex-col justify-start items-center text-black p-6 lg:p-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-2xl flex flex-col gap-6"
          >
            <div className="flex flex-col items-start">
              <h3 className={`text-3xl lg:text-4xl text-gray-800 ${FONTS.serif}`}>
                {format(today, 'MMMM, yyyy')}
              </h3>
            </div>

            <div className="w-full">
              <div className="grid grid-cols-7 mb-6 text-center">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                  <div key={i} className={`text-xs lg:text-sm font-bold tracking-widest ${i === 0 ? 'text-red-400' : 'text-gray-400'} ${FONTS.sans}`}>
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-y-6 lg:gap-y-10 text-center">
                {calendarDays.map((day, idx) => {
                  const isCurrentMonth = isSameMonth(day, monthStart);
                  const isMon = isMonday(day);
                  const isSun = day.getDay() === 0;
                  
                  return (
                    <div 
                      key={idx} 
                      className={`
                        relative flex flex-col items-center justify-center
                        ${!isCurrentMonth ? 'invisible' : ''}
                      `}
                    >
                      <span className={`
                        text-xl lg:text-2xl ${FONTS.serif} font-medium
                        ${isSun ? 'text-red-500' : 'text-gray-900'}
                        ${isMon ? 'text-gray-400' : ''}
                      `}>
                        {format(day, 'd')}
                      </span>
                      {/* Diagonal strikethrough for Monday (regular closing day) */}
                      {isMon && isCurrentMonth && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="w-8 h-[2px] bg-[#c57637] rotate-[-60deg] origin-center"></div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Regular closing day notice */}
            <div className="flex justify-center mt-4">
              <p className={`text-xs text-gray-400 ${FONTS.sans}`}>
                매주 월요일은 정기휴무입니다.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      </div>
    </section>
  );
};
