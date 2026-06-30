import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COFFEE_REGIONS } from '../../data';
import { CoffeeRegion } from '../../types';
import { MapPin, Globe, Compass, Star } from 'lucide-react';

export default function AtlasSlide() {
  const [selectedRegion, setSelectedRegion] = useState<CoffeeRegion>(COFFEE_REGIONS[0]);

  return (
    <div id="atlas-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#141410] border border-paradise-ochre/15 shadow-2xl overflow-hidden relative">
      
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-radial-gradient from-paradise-ochre/[0.03] via-transparent to-transparent pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <Globe className="w-3.5 h-3.5" />
            04 / ИНТЕРАКТИВНЫЙ АТЛАС
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-paradise-milk">
            Мир кофе на одном экране
          </h2>
        </div>
        <div className="bg-paradise-dark/50 px-4 py-2 rounded-xl border border-paradise-ochre/15 max-w-sm">
          <p className="font-sans text-xs sm:text-sm text-paradise-beige leading-relaxed font-light">
            «Гость видит, откуда приехало зерно, которое он пьет прямо сейчас»
          </p>
        </div>
      </div>

      {/* Interactive Map Area */}
      <div className="relative flex-1 my-6 min-h-[250px] lg:min-h-[300px] border border-paradise-milk/5 rounded-xl bg-paradise-dark/40 overflow-hidden flex flex-col lg:flex-row">
        
        {/* Simplified Aesthetic Map Container */}
        <div className="flex-1 relative h-64 lg:h-full bg-paradise-dark/25 p-4 flex items-center justify-center">
          
          {/* Stylized Grid Lines for Cartographic Look */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
            backgroundImage: 'radial-gradient(#f9f6f0 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }} />
          
          {/* Aesthetic Map Compass Rose */}
          <div className="absolute bottom-4 left-4 opacity-15 pointer-events-none">
            <Compass className="w-16 h-16 text-paradise-ochre stroke-[1]" />
          </div>

          {/* SVG Stylized Continents representation */}
          <svg viewBox="0 0 800 400" className="w-full h-full max-h-[380px] text-paradise-beige/10 fill-current opacity-40">
            {/* North America */}
            <path d="M50 80 L180 80 L200 130 L150 180 L120 170 L90 200 L50 150 Z" />
            {/* South America */}
            <path d="M150 200 L200 210 L250 270 L230 360 L200 370 L170 300 L140 240 Z" />
            {/* Europe & Asia */}
            <path d="M350 60 L450 50 L580 50 L750 80 L760 180 L680 230 L550 210 L480 180 L380 160 Z" />
            {/* Africa */}
            <path d="M380 170 L480 180 L520 220 L500 310 L440 330 L400 260 L360 210 Z" />
            {/* Australia */}
            <path d="M680 280 L740 280 L760 330 L700 340 Z" />
            {/* Grid Equator Line */}
            <line x1="0" y1="200" x2="800" y2="200" stroke="#c39b62" strokeWidth="0.5" strokeDasharray="5,5" opacity="0.3" />
            {/* Grid Prime Meridian Line */}
            <line x1="400" y1="0" x2="400" y2="400" stroke="#c39b62" strokeWidth="0.5" strokeDasharray="5,5" opacity="0.3" />
          </svg>

          {/* Glowing hot spots for regions */}
          {COFFEE_REGIONS.map((region) => {
            const isSelected = selectedRegion.id === region.id;
            return (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region)}
                className="absolute group transition-transform duration-300"
                style={{ left: `${region.coordinates.x}%`, top: `${region.coordinates.y}%` }}
              >
                {/* Outer pulsing ring */}
                <span className={`absolute -inset-4 rounded-full transition-all duration-500 scale-100 ${
                  isSelected 
                    ? 'bg-paradise-ochre/25 animate-ping' 
                    : 'bg-paradise-ochre/0 group-hover:bg-paradise-ochre/15 group-hover:scale-125'
                }`} />

                {/* Main pin marker */}
                <div className={`relative flex items-center justify-center w-6 h-6 rounded-full transition-all duration-300 ${
                  isSelected 
                    ? 'bg-paradise-ochre text-paradise-dark shadow-lg scale-110' 
                    : 'bg-paradise-dark/90 border border-paradise-ochre text-paradise-ochre group-hover:bg-paradise-ochre group-hover:text-paradise-dark'
                }`}>
                  <MapPin className="w-3.5 h-3.5" />
                </div>

                {/* Compact Region Label */}
                <div className="absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-paradise-dark/90 border border-paradise-ochre/10 px-2 py-0.5 rounded text-[10px] font-mono tracking-wider text-paradise-milk">
                  {region.nameRu}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Region Details Panel */}
        <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-paradise-milk/5 bg-paradise-dark/65 p-5 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRegion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block mb-1">
                  РЕГИОН ПРОИСХОЖДЕНИЯ
                </span>
                <h3 className="font-serif text-2xl font-light text-paradise-milk">
                  {selectedRegion.nameRu}
                </h3>
                <p className="font-mono text-xs text-paradise-muted tracking-wide italic">
                  {selectedRegion.name}
                </p>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div>
                  <span className="text-paradise-muted font-light block text-[10px] uppercase font-mono">Высота произрастания:</span>
                  <span className="text-paradise-beige font-serif italic text-base">{selectedRegion.altitude}</span>
                </div>
                <div>
                  <span className="text-paradise-muted font-light block text-[10px] uppercase font-mono">Климат терруара:</span>
                  <span className="text-paradise-milk/90 font-light leading-relaxed block mt-0.5">{selectedRegion.climate}</span>
                </div>
              </div>

              <div>
                <span className="text-paradise-muted font-light block text-[10px] uppercase font-mono mb-1.5">Вкусовые дескрипторы:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedRegion.descriptors.map((desc, i) => (
                    <span 
                      key={i} 
                      className="bg-paradise-ochre/10 text-paradise-ochre border border-paradise-ochre/20 text-[10px] px-2 py-0.5 rounded font-medium"
                    >
                      {desc}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-4 border-t border-paradise-milk/5 mt-4 text-[10px] font-mono text-paradise-muted flex items-center gap-1.5">
            <Star className="w-3 h-3 text-paradise-ochre fill-paradise-ochre/30" />
            <span>Коснитесь точек на карте</span>
          </div>
        </div>

      </div>

      {/* Slide footer note */}
      <div className="relative z-10 text-[11px] font-mono text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-3 flex justify-between items-center">
        <span>ЭКСКЛЮЗИВНЫЕ СВЯЗИ С ПЛАНТАЦИЯМИ</span>
        <span>4 ВЕДУЩИХ МИКРОЛОТА СЕЗОНА</span>
      </div>

    </div>
  );
}
