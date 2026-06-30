import { motion } from 'motion/react';

export default function ProblemSlide() {
  return (
    <div id="problem-slide" className="w-full h-full min-h-[500px] lg:h-[75vh] flex flex-col lg:flex-row overflow-hidden rounded-2xl bg-[#1d1d17] border border-paradise-ochre/10 shadow-2xl">
      
      {/* Left side: Photo of coffee shop interior */}
      <div className="w-full lg:w-1/2 relative h-64 lg:h-full">
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200" 
          alt="Aesthetic minimalist cafe interior"
          className="w-full h-full object-cover object-center filter brightness-90 contrast-95"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-paradise-dark/40" />
        
        {/* Floating aesthetic badge */}
        <div className="absolute bottom-6 left-6 bg-paradise-dark/70 backdrop-blur-md px-4 py-2 border border-paradise-ochre/20 rounded-lg">
          <p className="font-mono text-[10px] tracking-widest uppercase text-paradise-ochre">Атмосфера Paradise</p>
          <p className="font-serif text-sm italic text-paradise-beige">Кофе — это ритуал</p>
        </div>
      </div>

      {/* Right side: High-contrast striking copy */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-8 md:p-12 lg:p-16">
        
        <div className="space-y-4">
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-paradise-ochre animate-ping" />
            01 / ПРОБЛЕМА
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-paradise-milk leading-[1.2]">
            Разрыв цифрового опыта
          </h2>
        </div>

        <div className="my-6 space-y-6 max-w-xl">
          <p className="font-sans text-base sm:text-lg text-paradise-beige/85 leading-relaxed font-light">
            Вы вкладываете душу и создаете настоящую <span className="text-paradise-ochre font-medium">магию в заведении</span> и в соцсетях.
          </p>
          
          <div className="p-6 rounded-xl bg-paradise-dark/50 border border-red-950/20 shadow-inner">
            <p className="font-serif text-lg sm:text-xl italic text-paradise-milk/95 leading-relaxed font-light">
              «Но на кассе гость утыкается в обычный кусок ламинированной бумаги. Почему цифровой опыт бренда обрывается на самом важном этапе — этапе покупки?»
            </p>
          </div>
        </div>

        <div className="border-t border-paradise-milk/5 pt-6">
          <p className="font-mono text-[11px] text-paradise-muted tracking-wide uppercase">
            ТРАДИЦИОННОЕ МЕНЮ СЪЕДАЕТ ЦЕННОСТЬ ЗЕРНА
          </p>
        </div>

      </div>

    </div>
  );
}
