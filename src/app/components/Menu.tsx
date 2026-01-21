import { motion } from 'motion/react';
import { useContent } from '@/app/context/ContentContext';

const FONTS = {
  serif: "font-['ChosunCentennial',_'Times_New_Roman',_'Noto_Serif_KR',_serif]",
  sans: "font-['Lato',_'Noto_Sans_KR',_sans-serif]"
};

// Default menu items (used as fallback when DB is empty)
const defaultMenuItems = [
  {
    id: "1",
    name: "천연 발효종",
    eng_name: "Levain Sourdough",
    price: 8500,
    image_url: "https://images.unsplash.com/photo-1767065887079-2df64aae8ace?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2670",
    clip_path: "polygon(0 0, 100% 0, 100% 85%, 95% 88%, 90% 85%, 85% 88%, 80% 85%, 75% 88%, 70% 85%, 65% 88%, 60% 85%, 55% 88%, 50% 85%, 45% 88%, 40% 85%, 35% 88%, 30% 85%, 25% 88%, 20% 85%, 15% 88%, 10% 85%, 5% 88%, 0 85%)",
    border_radius: "0",
    display_order: 0,
    is_active: true
  },
  {
    id: "2",
    name: "크루아상",
    eng_name: "French Butter Croissant",
    price: 4200,
    image_url: "https://images.unsplash.com/photo-1751151856149-5ebf1d21586a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=2574",
    clip_path: "none",
    border_radius: "30% 70% 70% 30% / 30% 30% 70% 70%",
    display_order: 1,
    is_active: true
  },
  {
    id: "3",
    name: "바게트",
    eng_name: "Classic Baguette",
    price: 4500,
    image_url: "https://images.unsplash.com/photo-1642011951448-4d53556c10da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWd1ZXR0ZSUyMGJha2VyeSUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzY4OTU5NzExfDA&ixlib=rb-4.1.0&q=80&w=1080",
    clip_path: "none",
    border_radius: "200px 200px 0 0",
    display_order: 2,
    is_active: true
  },
  {
    id: "4",
    name: "뺑 오 쇼콜라",
    eng_name: "Pain au Chocolat",
    price: 4800,
    image_url: "https://images.unsplash.com/photo-1723985007381-b3dd779fb8ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWluJTIwYXUlMjBjaG9jb2xhdCUyMGJha2VyeXxlbnwxfHx8fDE3Njg5NTk3MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    clip_path: "polygon(10% 0, 100% 0, 100% 100%, 0 100%, 0 10%)",
    border_radius: "0",
    display_order: 3,
    is_active: true
  },
  {
    id: "5",
    name: "프레첼",
    eng_name: "Dark Chocolate Pretzel",
    price: 5000,
    image_url: "https://images.unsplash.com/photo-1736098947753-2f827b34b17b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0emVsJTIwYmFrZXJ5JTIwZGFya3xlbnwxfHx8fDE3Njg5NTk3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    clip_path: "none",
    border_radius: "50% 50% 50% 50% / 60% 60% 40% 40%",
    display_order: 4,
    is_active: true
  }
];

export const Menu = () => {
  const { menuItems: dbMenuItems, loading } = useContent();
  
  // Use DB items if available, otherwise fallback to defaults
  const menuItems = dbMenuItems.length > 0 ? dbMenuItems : defaultMenuItems;

  return (
    <section id="menu" className="min-h-screen p-8 lg:p-16 flex flex-col justify-center bg-white">
      <div className="mb-20 pl-4 border-l-2 border-[#c57637]">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={`text-4xl lg:text-5xl font-bold mb-4 ${FONTS.serif} text-black`}
        >
          The Menu
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className={`text-xs ${FONTS.sans} text-[#abb8c3] tracking-wider font-bold`}
        >
          OUR SIGNATURE SELECTION
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20 w-full">
        {menuItems.map((item, index) => (
          <div 
            key={item.id} 
            className={`flex flex-col gap-4 ${index % 2 !== 0 ? 'md:mt-48' : ''}`}
          >
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="overflow-hidden aspect-square relative"
              style={{
                 clipPath: item.clip_path !== "none" ? item.clip_path : undefined,
                 borderRadius: item.border_radius !== "0" ? item.border_radius : undefined
              }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-black/40 flex items-center justify-center z-10"
              >
                <span className={`text-white text-2xl ${FONTS.serif}`}>₩ {item.price.toLocaleString()}</span>
              </motion.div>
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                src={item.image_url} 
                alt={item.eng_name} 
                className="w-full h-full object-cover" 
              />
            </motion.div>
            <div className="text-center md:text-left">
              <h3 className={`text-2xl mb-1 ${FONTS.serif} text-black`}>{item.name}</h3>
              <p className={`text-sm text-[#c57637] ${FONTS.sans} font-medium`}>{item.eng_name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
