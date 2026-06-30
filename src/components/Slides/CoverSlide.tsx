import { motion } from 'motion/react';

export default function CoverSlide() {
  return (
    <div id="cover-slide" className="relative w-full h-full min-h-[500px] lg:h-[75vh] flex flex-col justify-between overflow-hidden rounded-2xl bg-[#24241c] border border-paradise-ochre/10 shadow-2xl">
      {/* Background image with absolute positioning and rich overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1600" 
          alt="Coffee plantation at sunrise"
          className="w-full h-full object-cover object-center opacity-45 scale-105 filter brightness-95 contrast-105 transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to blend into our #1a1a14 background and add depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark via-paradise-dark/60 to-paradise-dark/80" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-paradise-dark/90" />
      </div>

      {/* Slide Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between p-8 md:p-12 lg:p-16 flex-1">
        
        {/* Top brand accent */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex items-center space-x-3"
        >
          <div className="h-0.5 w-12 bg-paradise-ochre" />
          <span className="font-mono text-xs tracking-[0.25em] text-paradise-ochre uppercase">PARADISE COFFEE</span>
        </motion.div>

        {/* Center / Lower Main Typography */}
        <div className="my-auto max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-paradise-milk leading-[1.1] tracking-tight"
          >
            Paradise Coffee Atlas
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
            className="mt-6 font-serif text-xl sm:text-2xl md:text-3xl italic text-paradise-beige/90 leading-relaxed font-light border-l border-paradise-ochre/35 pl-6"
          >
            Как оживить историю зерна в телефоне гостя
          </motion.p>
        </div>

        {/* Bottom clean info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.9 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-8 border-t border-paradise-milk/5 text-paradise-muted text-xs font-mono tracking-widest uppercase gap-4"
        >
          <div>ЦЕННОСТЬ ПРОИСХОЖДЕНИЯ — СЕЙЧАС НА ЭКРАНЕ</div>
          <div className="flex items-center gap-2">
            <span>ЛИСТАЙТЕ ДЛЯ СТАРТА</span>
            <span className="animate-pulse">→</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
