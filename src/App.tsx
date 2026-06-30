import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee
} from 'lucide-react';

import CoverSlide from './components/Slides/CoverSlide';
import ProblemSlide from './components/Slides/ProblemSlide';
import IdeaSlide from './components/Slides/IdeaSlide';
import JourneySlide from './components/Slides/JourneySlide';
import AtlasSlide from './components/Slides/AtlasSlide';
import CountrySlide from './components/Slides/CountrySlide';
import DrinkSlide from './components/Slides/DrinkSlide';
import PassportSlide from './components/Slides/PassportSlide';
import StoriesSlide from './components/Slides/StoriesSlide';
import FinalSlide from './components/Slides/FinalSlide';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const TOTAL_SLIDES = 10;

  const SLIDE_TITLES = [
    "Обложка",
    "Проблема бренда",
    "Идея проекта",
    "Путь пользователя",
    "Интерактивный Атлас",
    "Ценность страны",
    "Увеличение чека",
    "Кофейный Паспорт",
    "Медиа-Истории",
    "Финальный Оффер"
  ];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  };

  // Render correct slide based on index
  const renderSlide = () => {
    switch (currentSlide) {
      case 0: return <CoverSlide />;
      case 1: return <ProblemSlide />;
      case 2: return <IdeaSlide />;
      case 3: return <JourneySlide />;
      case 4: return <AtlasSlide />;
      case 5: return <CountrySlide />;
      case 6: return <DrinkSlide />;
      case 7: return <PassportSlide />;
      case 8: return <StoriesSlide />;
      case 9: return <FinalSlide />;
      default: return <CoverSlide />;
    }
  };

  return (
    <div className="min-h-screen bg-paradise-dark text-paradise-milk selection:bg-paradise-ochre selection:text-paradise-dark font-sans flex flex-col justify-between py-6 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* Top Global Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-paradise-milk/10 z-50">
        <div 
          className="h-full bg-paradise-ochre transition-all duration-300 ease-out shadow-[0_0_8px_rgba(234,179,8,0.5)]" 
          style={{ width: `${((currentSlide + 1) / TOTAL_SLIDES) * 100}%` }}
        />
      </div>

      {/* Upper Navigation Header */}
      <header className="flex flex-col sm:flex-row justify-between items-center border-b border-paradise-milk/5 pb-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-paradise-ochre/10 border border-paradise-ochre/20 flex items-center justify-center text-paradise-ochre shadow-lg animate-pulse">
            <Coffee className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif text-lg tracking-wide text-paradise-milk font-light">
              Paradise <span className="text-paradise-ochre italic">Atlas Pitch</span>
            </h1>
            <p className="font-mono text-[9px] text-paradise-muted tracking-widest uppercase">
              Интерактивная презентация экосистемы
            </p>
          </div>
        </div>
      </header>

      {/* Main Slide Carousel stage */}
      <main className="flex-1 my-6 flex flex-col justify-center overflow-hidden">
        <div className="relative w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                const swipeThreshold = 50;
                if (info.offset.x < -swipeThreshold) {
                  handleNext();
                } else if (info.offset.x > swipeThreshold) {
                  handlePrev();
                }
              }}
              className="cursor-grab active:cursor-grabbing touch-pan-y"
            >
              {renderSlide()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Slide Index Bar & Bottom Navigator */}
      <footer className="border-t border-paradise-milk/5 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Slide Selector Indicators */}
        <div className="flex gap-1.5 flex-wrap justify-center">
          {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentSlide(idx);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx 
                  ? 'w-8 bg-paradise-ochre' 
                  : 'w-2 bg-paradise-milk/15 hover:bg-paradise-milk/40'
              }`}
              title={SLIDE_TITLES[idx]}
            />
          ))}
        </div>

        {/* Controls and Label */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="font-mono text-[9px] text-paradise-muted uppercase tracking-wider block">
              Смахните (свайп) для переключения
            </span>
            <span className="font-serif text-sm italic text-paradise-beige">
              {currentSlide + 1} из {TOTAL_SLIDES}: {SLIDE_TITLES[currentSlide]}
            </span>
          </div>
        </div>

      </footer>

    </div>
  );
}
