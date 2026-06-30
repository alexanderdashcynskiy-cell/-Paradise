import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Compass, Star, Sparkles, CheckCircle2 } from 'lucide-react';

interface Stamp {
  id: string;
  country: string;
  countryRu: string;
  city: string;
  date: string;
  color: string;
  rotation: number;
}

const PASSPORT_STAMPS: Stamp[] = [
  { id: 'kenya', country: 'KENYA', countryRu: 'Кения', city: 'NYERI', date: '30 JUN 2026', color: 'border-amber-600 text-amber-600', rotation: -12 },
  { id: 'colombia', country: 'COLOMBIA', countryRu: 'Колумбия', city: 'ANTIOQUIA', date: '15 MAY 2026', color: 'border-emerald-600 text-emerald-600', rotation: 8 },
  { id: 'ethiopia', country: 'ETHIOPIA', countryRu: 'Эфиопия', city: 'YRGACHEFFE', date: '18 APR 2026', color: 'border-blue-600 text-blue-600', rotation: -5 },
  { id: 'sumatra', country: 'SUMATRA', countryRu: 'Суматра', city: 'KERINCI', date: '21 MAR 2026', color: 'border-rose-600 text-rose-600', rotation: 15 }
];

export default function PassportSlide() {
  const [collectedStampIds, setCollectedStampIds] = useState<string[]>(['kenya']); // start with 1 stamped to make it visually obvious, let users click others

  const handleStampToggle = (id: string) => {
    setCollectedStampIds(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  return (
    <div id="passport-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#1d1d17] border border-paradise-ochre/15 shadow-2xl overflow-hidden relative">
      
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-paradise-ochre/[0.01] rounded-full blur-3xl pointer-events-none" />

      {/* Slide Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-paradise-milk/5 pb-4 relative z-10">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <Award className="w-3.5 h-3.5" />
            07 / ИГРОВАЯ ЛОЯЛЬНОСТЬ (PASSPORT)
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-paradise-milk">
            Геймификация лояльности: Кофейный загранпаспорт
          </h2>
        </div>
      </div>

      {/* Passport Book Layout Container */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 my-6 items-stretch relative z-10">
        
        {/* Left: The Virtual Passport Document (Vintage design) */}
        <div className="w-full lg:w-7/12 flex items-center justify-center p-2">
          <div className="w-full max-w-[580px] bg-[#29261f] rounded-2xl border-2 border-paradise-ochre/25 overflow-hidden shadow-2xl p-6 md:p-8 flex flex-col justify-between relative">
            
            {/* Watermark grid overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
              backgroundImage: 'radial-gradient(#f9f6f0 1.5px, transparent 1.5px)',
              backgroundSize: '16px 16px'
            }} />
            <div className="absolute inset-4 border border-paradise-ochre/10 pointer-events-none rounded-xl" />

            {/* Passport header */}
            <div className="flex justify-between items-start border-b border-paradise-ochre/20 pb-4">
              <div className="space-y-0.5">
                <p className="font-mono text-[9px] tracking-widest text-paradise-ochre uppercase">PARADISE COFFEE REPUBLIC</p>
                <h3 className="font-serif text-xl text-paradise-milk tracking-wide">PASSPORT / ПАСПОРТ</h3>
              </div>
              <Compass className="w-10 h-10 text-paradise-ochre/40 stroke-[1]" />
            </div>

            {/* Stamp grid (Internal page) */}
            <div className="my-6 grid grid-cols-2 gap-4">
              {PASSPORT_STAMPS.map((stamp) => {
                const isStamped = collectedStampIds.includes(stamp.id);
                return (
                  <div
                    key={stamp.id}
                    onClick={() => handleStampToggle(stamp.id)}
                    className="relative aspect-square rounded-xl border border-paradise-ochre/15 bg-paradise-dark/45 hover:bg-paradise-dark/80 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center p-4 overflow-hidden group select-none"
                  >
                    <AnimatePresence>
                      {isStamped ? (
                        <motion.div
                          initial={{ scale: 2, opacity: 0, rotate: stamp.rotation - 15 }}
                          animate={{ scale: 1, opacity: 0.9, rotate: stamp.rotation }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          transition={{ type: 'spring', damping: 12, stiffness: 100 }}
                          className={`absolute inset-4 border-2 border-dashed ${stamp.color} rounded-full flex flex-col items-center justify-center text-center p-2 pointer-events-none`}
                        >
                          <span className="font-mono text-[8px] tracking-widest uppercase opacity-75">{stamp.city}</span>
                          <span className="font-serif text-xs font-bold my-0.5 tracking-wider">{stamp.country}</span>
                          <span className="font-mono text-[8px] opacity-75">{stamp.date}</span>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-dashed border-current rounded-full w-[90%] h-[90%] opacity-20" />
                        </motion.div>
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center space-y-2 group-hover:scale-105 transition-transform">
                          <div className="w-10 h-10 rounded-full border border-dashed border-paradise-muted/40 flex items-center justify-center text-paradise-muted/50 group-hover:border-paradise-ochre/40 group-hover:text-paradise-ochre transition-all">
                            <span className="text-sm font-serif italic">+</span>
                          </div>
                          <p className="font-serif text-sm italic text-paradise-muted group-hover:text-paradise-beige">{stamp.countryRu}</p>
                          <span className="font-mono text-[8px] text-paradise-muted/60 uppercase tracking-widest">нажмите чтобы пить</span>
                        </div>
                      )}
                    </AnimatePresence>

                    {/* Stamped indicators */}
                    {isStamped && (
                      <div className="absolute top-2 right-2 bg-paradise-ochre/10 rounded-full p-0.5 border border-paradise-ochre/25">
                        <CheckCircle2 className="w-3 h-3 text-paradise-ochre" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Passport user footer info */}
            <div className="border-t border-paradise-ochre/20 pt-4 flex justify-between items-end">
              <div className="space-y-1">
                <span className="font-mono text-[8px] text-paradise-muted block uppercase">ВЛАДЕЛЕЦ АТЛАСА</span>
                <p className="font-sans text-xs text-paradise-milk font-light">Alexander D. (Амбассадор Кении)</p>
              </div>
              <div className="text-right">
                <span className="font-mono text-[8px] text-paradise-muted block uppercase">ПРОГРЕСС АТЛАСА</span>
                <p className="font-mono text-xs text-paradise-ochre font-semibold">{collectedStampIds.length} из 4 стран</p>
              </div>
            </div>

          </div>
        </div>

        {/* Right: Pitch & Copy explanations */}
        <div className="w-full lg:w-5/12 flex flex-col justify-between p-2 lg:p-4 space-y-6">
          
          <div className="space-y-5">
            <h3 className="font-serif text-2xl italic font-light text-paradise-ochre leading-relaxed">
              От рутины — к личному рекорду
            </h3>
            
            {/* Main user request copy explicitly matched */}
            <div className="bg-paradise-dark/50 border border-paradise-milk/5 p-5 rounded-xl">
              <p className="font-serif text-lg text-paradise-milk/95 leading-relaxed font-light italic">
                «Геймификация лояльности. Гости коллекционируют штампы за каждую выпитую страну, превращая рутину в личный кофейный рекорд»
              </p>
            </div>

            <p className="font-sans text-sm text-paradise-beige/85 leading-relaxed font-light">
              Вместо скучной накопительной системы «каждая 6-я чашка бесплатно», Атлас предлагает гостю <strong className="text-paradise-ochre font-medium">коллекционный челлендж</strong>. Гости стремятся заполнить все страницы загранпаспорта, заказывая напитки из новых регионов из чистого азарта.
            </p>

            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 text-xs text-paradise-beige font-light">
                <Star className="w-3.5 h-3.5 text-paradise-ochre fill-paradise-ochre/20 flex-shrink-0" />
                <span>Увеличение LTV (повторных визитов) на 32%</span>
              </li>
              <li className="flex items-center gap-3 text-xs text-paradise-beige font-light">
                <Star className="w-3.5 h-3.5 text-paradise-ochre fill-paradise-ochre/20 flex-shrink-0" />
                <span>Гости сами делятся своим штампованным паспортом в Instagram</span>
              </li>
              <li className="flex items-center gap-3 text-xs text-paradise-beige font-light">
                <Star className="w-3.5 h-3.5 text-paradise-ochre fill-paradise-ochre/20 flex-shrink-0" />
                <span>Награды и звания: от «Кофейного новичка» до «Мастера терруара»</span>
              </li>
            </ul>
          </div>

          {/* Gamification interaction guide */}
          <div className="bg-paradise-ochre/5 border border-paradise-ochre/15 rounded-xl p-4 flex items-center gap-2.5">
            <Sparkles className="text-paradise-ochre w-4 h-4 flex-shrink-0" />
            <p className="font-sans text-[11px] text-paradise-beige leading-snug font-light">
              <strong>Попробуйте интерактив:</strong> Нажимайте на пустые ячейки паспорта, чтобы симулировать простановку печатей при покупке кофе.
            </p>
          </div>

        </div>

      </div>

      {/* Slide Footer */}
      <div className="text-[11px] font-mono text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-3 flex justify-between items-center relative z-10">
        <span>АКТИВАЦИЯ ЛОЯЛЬНОСТИ 2.0</span>
        <span>ПОВЫШЕНИЕ ЧАСТОТЫ ПОКУПОК НА 24%</span>
      </div>

    </div>
  );
}
