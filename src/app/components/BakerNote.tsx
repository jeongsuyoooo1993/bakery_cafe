import { motion } from 'motion/react';

const FONTS = {
  serif: "font-['ChosunCentennial',_'Times_New_Roman',_'Noto_Serif_KR',_serif]",
  sans: "font-['Lato',_'Noto_Sans_KR',_sans-serif]"
};

export const BakerNote = () => {
  return (
    <section className="bg-white py-24 px-8 lg:px-16 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full flex flex-col gap-12">
        
        {/* Image Side - Moved to Top */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full aspect-[4/3] overflow-hidden"
        >
           <img 
             src="https://images.unsplash.com/photo-1716237388463-14fdbfc0ca5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlciUyMGhhbmRzJTIwa25lYWRpbmclMjBkb3VnaCUyMGNsb3NlJTIwdXAlMjBtb29keXxlbnwxfHx8fDE3Njg5NTkzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
             alt="Baker kneading dough" 
             className="w-full h-full object-cover" 
           />
        </motion.div>

        {/* Text Side */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className={`block text-[#c57637] text-sm tracking-widest font-bold mb-4 ${FONTS.sans} uppercase`}>
              Baker's Note
            </span>
            <h3 className={`text-3xl lg:text-4xl leading-tight text-black mb-6 ${FONTS.serif}`}>
              정직한 재료에<br />
              시간을 더합니다
            </h3>
            <p className={`text-gray-600 leading-relaxed ${FONTS.sans} font-light`}>
              매일 새벽, 차가운 공기 속에서 반죽을 빚습니다.<br />
              화려한 기교보다는 투박하지만 깊은 맛을 내기 위해<br />
              우리는 조금 느린 방식을 고집합니다.<br /><br />
              가장 기본이 되는 밀가루, 물, 소금.<br />
              그리고 기다림이라는 재료가 만나<br />
              당신의 식탁에 따뜻한 온기가 되기를 바랍니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="pt-4"
          >
            <div className={`text-lg ${FONTS.serif} text-black`}>Head Baker</div>
            <div className={`text-sm text-gray-400 ${FONTS.sans} mt-1`}>Kim Sowol</div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
