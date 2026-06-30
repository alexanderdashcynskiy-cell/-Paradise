import { motion } from 'motion/react';

export default function IdeaSlide() {
  return (
    <div id="idea-slide" className="w-full h-full min-h-[500px] lg:h-[75vh] flex flex-col lg:flex-row overflow-hidden rounded-2xl bg-[#1d1d17] border border-paradise-ochre/10 shadow-2xl">
      
      {/* Left Column: Direct and powerful idea pitch */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-8 md:p-12 lg:p-16 order-2 lg:order-1">
        
        <div className="space-y-4">
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-paradise-ochre" />
            02 / ИДЕЯ
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-paradise-milk leading-[1.2]">
            Интерактивный глянец
          </h2>
        </div>

        <div className="my-6 space-y-6 max-w-xl">
          <h3 className="font-serif text-2xl sm:text-3xl italic text-paradise-ochre font-light leading-relaxed">
            Paradise Coffee Atlas
          </h3>
          
          <p className="font-sans text-base sm:text-lg text-paradise-beige/90 leading-relaxed font-light">
            Это первый интерактивный глянец <span className="text-paradise-milk font-normal underline decoration-paradise-ochre/40 underline-offset-4">прямо внутри Telegram</span>.
          </p>
          
          <p className="font-sans text-base text-paradise-muted leading-relaxed font-light">
            Мы не просто оцифровали меню в бездушный список позиций. Мы дали гостю возможность выбирать не напиток, а путешествие — погружаясь в историю каждого фермера, терруара и дескриптора.
          </p>
        </div>

        <div className="border-t border-paradise-milk/5 pt-6 flex items-center gap-4">
          <span className="font-mono text-xs text-paradise-ochre">TELEGRAM APP</span>
          <span className="h-1 w-1 rounded-full bg-paradise-muted" />
          <span className="font-mono text-xs text-paradise-muted">ГЛУБОКОЕ ВОВЛЕЧЕНИЕ GUEST-EXPERIENCE</span>
        </div>

      </div>

      {/* Right Column: Exquisite crop of perfect coffee cup */}
      <div className="w-full lg:w-1/2 relative h-64 lg:h-full order-1 lg:order-2 flex items-center justify-center bg-[#151510] p-6 lg:p-12">
        <div className="relative w-full h-full max-h-[450px] overflow-hidden rounded-xl border border-paradise-ochre/20 shadow-2xl group">
          <img 
            src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=1200" 
            alt="Perfect cup of specialty coffee"
            className="w-full h-full object-cover object-center filter saturate-[0.8] brightness-90 group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark/90 via-transparent to-transparent" />
          
          {/* Framed overlay with coordinates */}
          <div className="absolute inset-4 border border-paradise-beige/10 pointer-events-none rounded-lg" />
          
          <div className="absolute bottom-6 right-6 text-right">
            <span className="font-mono text-[10px] tracking-widest text-paradise-beige/60 uppercase">SERVED AT PARADISE</span>
            <p className="font-serif text-lg text-paradise-milk italic">86.5+ SCA Score</p>
          </div>
        </div>
      </div>

    </div>
  );
}
