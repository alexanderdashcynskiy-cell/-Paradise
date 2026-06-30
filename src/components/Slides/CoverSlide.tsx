import { motion } from 'motion/react';
import { Compass, Sparkles, RefreshCw, Eye } from 'lucide-react';

interface CoverSlideProps {
  onSelectPath?: (index: number) => void;
}

export default function CoverSlide({ onSelectPath }: CoverSlideProps) {
  return (
    <div id="cover-slide" className="relative w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between overflow-hidden rounded-2xl bg-[#141410] border border-paradise-ochre/15 shadow-2xl">
      {/* Background image with absolute positioning and rich overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1600" 
          alt="Coffee plantation at sunrise"
          className="w-full h-full object-cover object-center opacity-25 scale-105 filter brightness-[0.7] contrast-105"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to blend into our dark background and add depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark via-paradise-dark/75 to-paradise-dark/90" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-paradise-dark/95" />
      </div>

      {/* Slide Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between p-6 md:p-10 lg:p-12 flex-1">
        
        {/* Top brand accent */}
        <div className="flex items-center space-x-3">
          <div className="h-0.5 w-12 bg-paradise-ochre" />
          <span className="font-mono text-xs tracking-[0.25em] text-paradise-ochre uppercase font-medium">PARADISE COFFEE</span>
        </div>

        {/* Hero Section */}
        <div className="my-auto py-6 max-w-5xl space-y-8">
          <div className="space-y-4">
            <span className="font-sans text-xs tracking-widest text-paradise-ochre uppercase block font-medium">ДВА ПУТИ. ОДИН PARADISE.</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-paradise-milk leading-[1.1] tracking-tight">
              Куда отправимся сегодня?
            </h1>
            <p className="font-sans text-sm sm:text-base md:text-lg text-paradise-beige/85 max-w-2xl font-light leading-relaxed">
              Исследуйте происхождение кофе или выберите авторский напиток под своё настроение.
            </p>
          </div>

          {/* Interactive Path Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 max-w-4xl">
            {/* Path 1: Atlas of Grain */}
            <motion.button 
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.995 }}
              onClick={() => onSelectPath?.(4)}
              className="text-left p-5 rounded-xl border border-paradise-ochre/15 bg-paradise-dark/80 hover:bg-[#1d1d17] hover:border-paradise-ochre/35 transition-all duration-300 group flex gap-4 items-start shadow-lg"
            >
              <div className="p-3 rounded-lg bg-paradise-ochre/10 text-paradise-ochre group-hover:bg-paradise-ochre group-hover:text-paradise-dark transition-colors mt-1">
                <Compass className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-paradise-ochre tracking-widest uppercase font-semibold">ПУТЬ 1</span>
                  <span className="text-[10px] text-paradise-muted uppercase tracking-wider">• КЛИК ДЛЯ ПЕРЕХОДА</span>
                </div>
                <h3 className="font-serif text-lg text-paradise-milk font-light group-hover:text-paradise-ochre transition-colors">АТЛАС ЗЕРНА</h3>
                <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                  Исследовать происхождение кофе. Путешествие в мир кофе и историй фермеров.
                </p>
              </div>
            </motion.button>

            {/* Path 2: Signature Drinks */}
            <motion.button 
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.995 }}
              onClick={() => onSelectPath?.(6)}
              className="text-left p-5 rounded-xl border border-paradise-ochre/15 bg-paradise-dark/80 hover:bg-[#1d1d17] hover:border-paradise-ochre/35 transition-all duration-300 group flex gap-4 items-start shadow-lg"
            >
              <div className="p-3 rounded-lg bg-paradise-ochre/10 text-paradise-ochre group-hover:bg-paradise-ochre group-hover:text-paradise-dark transition-colors mt-1">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-paradise-ochre tracking-widest uppercase font-semibold">ПУТЬ 2</span>
                  <span className="text-[10px] text-paradise-muted uppercase tracking-wider">• КЛИК ДЛЯ ПЕРЕХОДА</span>
                </div>
                <h3 className="font-serif text-lg text-paradise-milk font-light group-hover:text-paradise-ochre transition-colors">АВТОРСКИЕ НАПИТКИ</h3>
                <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                  Освежиться авторским напитком. Коллекция вкусов и сезонное вдохновение.
                </p>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Business Values - Paradise is: */}
        <div className="pt-6 border-t border-paradise-milk/5 space-y-3">
          <span className="font-mono text-[9px] tracking-widest text-paradise-muted uppercase block font-semibold">
            БИЗНЕС-ЦЕННОСТЬ (PARADISE — ЭТО):
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="p-1 rounded bg-paradise-ochre/10 text-paradise-ochre mt-0.5">
                <RefreshCw className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="font-serif text-sm text-paradise-milk font-light">Проверенное сырье</h4>
                <p className="font-sans text-[11px] text-paradise-muted font-light">Сотрудничаем с лучшими импортерами спешелти кофе.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1 rounded bg-paradise-ochre/10 text-paradise-ochre mt-0.5">
                <Compass className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="font-serif text-sm text-paradise-milk font-light">Свежеобжаренный кофе</h4>
                <p className="font-sans text-[11px] text-paradise-muted font-light">Обжариваем небольшими партиями.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1 rounded bg-paradise-ochre/10 text-paradise-ochre mt-0.5">
                <Eye className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="font-serif text-sm text-paradise-milk font-light">Осознанный подход</h4>
                <p className="font-sans text-[11px] text-paradise-muted font-light">К качеству, вкусу и людям.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
