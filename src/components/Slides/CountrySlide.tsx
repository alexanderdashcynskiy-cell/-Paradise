import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CoffeeRegion } from '../../types';
import { COFFEE_REGIONS } from '../../data';
import { User, Flame, Compass, SunDim } from 'lucide-react';

export default function CountrySlide() {
  const [activeRegionId, setActiveRegionId] = useState<string>('kenya'); // Default to Kenya as requested in proposal

  const selectedRegion = COFFEE_REGIONS.find(r => r.id === activeRegionId) || COFFEE_REGIONS[0];

  // Specific high quality curated images for Colombian vs Kenyan origin
  const regionImages: Record<string, string> = {
    colombia: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=800', // sorting coffee beans
    kenya: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=800'  // vibrant farmer profile
  };

  return (
    <div id="country-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#1d1d17] border border-paradise-ochre/15 shadow-2xl overflow-hidden">
      
      {/* Slide Header & Regional Toggle */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-paradise-milk/5 pb-4">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <Compass className="w-3.5 h-3.5" />
            05 / КАРТОЧКА СТРАНЫ В ТЕЛЕФОНЕ
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-paradise-milk">
            Ценность происхождения: Продаем историю, а не напиток
          </h2>
        </div>
        
        {/* Toggle selector */}
        <div className="flex bg-paradise-dark p-1 rounded-lg border border-paradise-ochre/25 self-start sm:self-auto">
          <button
            onClick={() => setActiveRegionId('kenya')}
            className={`px-4 py-1.5 rounded-md font-serif text-sm italic transition-all ${
              activeRegionId === 'kenya' 
                ? 'bg-paradise-ochre text-paradise-dark font-medium shadow' 
                : 'text-paradise-muted hover:text-paradise-milk'
            }`}
          >
            Кения Nyeri
          </button>
          <button
            onClick={() => setActiveRegionId('colombia')}
            className={`px-4 py-1.5 rounded-md font-serif text-sm italic transition-all ${
              activeRegionId === 'colombia' 
                ? 'bg-paradise-ochre text-paradise-dark font-medium shadow' 
                : 'text-paradise-muted hover:text-paradise-milk'
            }`}
          >
            Колумбия Finca Loma
          </button>
        </div>
      </div>

      {/* Main Content Split Area */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 lg:gap-10 my-6">
        
        {/* Left Column: Portrait & Stats */}
        <div className="w-full lg:w-5/12 flex flex-col justify-between">
          <div className="relative rounded-xl overflow-hidden h-64 lg:h-full border border-paradise-ochre/10 shadow-lg bg-paradise-dark">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeRegionId}
                src={regionImages[activeRegionId]}
                alt={selectedRegion.farmerName}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 0.85, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover object-center filter sepia-[0.15]"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark via-paradise-dark/20 to-transparent" />
            
            {/* Farmer badge */}
            <div className="absolute bottom-4 left-4 right-4 bg-paradise-dark/90 backdrop-blur-md p-4 rounded-lg border border-paradise-ochre/15">
              <p className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase">НАШ ПАРТНЕР</p>
              <p className="font-serif text-lg text-paradise-milk font-light leading-snug">{selectedRegion.farmerName}</p>
              <p className="font-sans text-xs text-paradise-muted mt-0.5">{selectedRegion.farmerTitle}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial story columns */}
        <div className="w-full lg:w-7/12 flex flex-col justify-between space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegionId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 flex-1"
            >
              <div>
                <h3 className="font-serif text-2xl text-paradise-ochre italic font-light mb-2">
                  Почему за это зерно готовы переплачивать?
                </h3>
                <p className="font-sans text-sm text-paradise-milk/90 font-light leading-relaxed">
                  {selectedRegion.farmerBio}
                </p>
              </div>

              {/* Grid of parameters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-paradise-dark/45 border border-paradise-milk/5 space-y-1">
                  <div className="flex items-center gap-2 text-paradise-ochre">
                    <SunDim className="w-4 h-4" />
                    <span className="font-mono text-[10px] tracking-widest uppercase">Микроклимат терруара</span>
                  </div>
                  <p className="font-sans text-xs text-paradise-beige leading-relaxed font-light">
                    {selectedRegion.climate}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-paradise-dark/45 border border-paradise-milk/5 space-y-1">
                  <div className="flex items-center gap-2 text-paradise-ochre">
                    <Flame className="w-4 h-4" />
                    <span className="font-mono text-[10px] tracking-widest uppercase">Стандарты обработки</span>
                  </div>
                  <p className="font-sans text-xs text-paradise-beige leading-relaxed font-light">
                    {selectedRegion.originDetails}
                  </p>
                </div>
              </div>

              {/* Flavor profiles / descriptors as a prominent highlight */}
              <div className="border-t border-paradise-milk/5 pt-4">
                <span className="font-mono text-[10px] text-paradise-muted tracking-widest uppercase block mb-2">
                  КЛЮЧЕВЫЕ ДЕСКРИПТОРЫ (ТО ЧТО ГОСТЬ НАЙДЕТ В ЧАШКЕ)
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedRegion.descriptors.map((desc, i) => (
                    <span 
                      key={i} 
                      className="bg-paradise-dark border border-paradise-ochre/25 text-paradise-milk font-serif italic text-sm px-3.5 py-1.5 rounded-lg shadow-sm"
                    >
                      {desc}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Business Pitch for director */}
          <div className="bg-paradise-ochre/5 border border-paradise-ochre/15 rounded-xl p-4 flex items-start gap-3">
            <span className="text-paradise-ochre text-lg">💡</span>
            <div>
              <p className="font-sans text-xs text-paradise-beige font-light leading-relaxed">
                <strong className="text-paradise-ochre font-medium">Маркетинговый эффект:</strong> Демонстрация фермерских портретов и климатической карты переводит кофе из разряда утилитарного бодрящего напитка в категорию <span className="text-paradise-milk underline decoration-paradise-ochre/20">гастрономического опыта</span>, оправдывая наценку в 30-50% за спешелти-сорт.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Slide footer info */}
      <div className="text-[11px] font-mono text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-3 flex justify-between items-center">
        <span>РАБОТА С ЧУВСТВАМИ ГОСТЯ</span>
        <span>ОБЪЁМ ПРОДАЖ СОРТА ВЫРАСТАЕТ НА 28%</span>
      </div>

    </div>
  );
}
