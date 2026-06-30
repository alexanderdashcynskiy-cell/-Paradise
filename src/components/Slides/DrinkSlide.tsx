import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Check, Flame, ShoppingBag, Eye, Heart } from 'lucide-react';

export default function DrinkSlide() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedDrink, setSelectedDrink] = useState<'matcha' | 'strawberry'>('strawberry');
  const [isOrdered, setIsOrdered] = useState(false);

  const MENU_CATEGORIES = [
    "Ягодные", "Цитрусовые", "Травяные и цветочные", "На матче", "Лимонады", "Молочные"
  ];

  const SCENARIO_STEPS = [
    {
      number: '1',
      title: 'Выбор коллекции',
      description: 'Сезонное обновление позиций под текущую погоду.',
      icon: Sparkles
    },
    {
      number: '2',
      title: 'Выбор напитка',
      description: 'Понятное меню в один клик (Юдзу-матча тоник, Клубника-базилик лимонад).',
      icon: ShoppingBag
    },
    {
      number: '3',
      title: 'Просмотр состава',
      description: 'Прозрачность ингредиентов (Клубника, Базилик, Лимонный сок, КБЖУ).',
      icon: Eye
    },
    {
      number: '4',
      title: 'Заказ',
      description: 'Финальный экран подтверждения: «Готово! Ваш напиток добавлен в корзину».',
      icon: Check
    }
  ];

  // Helper render for the smartphone preview based on selected step
  const renderPhonePreview = () => {
    switch (activeStep) {
      case 0: // Выбор коллекции
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e]">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 1 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Сезонная коллекция</h4>
            </div>
            
            <div className="bg-[#1c1c16] border border-paradise-ochre/20 rounded-xl p-4 my-auto text-center space-y-3 shadow-lg">
              <div className="w-10 h-10 rounded-full bg-paradise-ochre/10 text-paradise-ochre flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-paradise-muted uppercase tracking-widest block">ПОГОДА СЕГОДНЯ: +26°C, СОЛНЕЧНО</span>
                <h5 className="font-serif text-base text-paradise-milk">Летняя освежающая коллекция</h5>
                <p className="font-sans text-[10px] text-paradise-muted font-light leading-relaxed">
                  Атлас автоматически адаптирует выдачу меню: в жаркий день наверх поднимаются лимонады и холодная матча, согревая в прохладу.
                </p>
              </div>
            </div>

            <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
              {MENU_CATEGORIES.slice(0, 3).map((cat, i) => (
                <span key={i} className="text-[8px] border border-paradise-milk/10 bg-paradise-dark text-paradise-beige px-2 py-0.5 rounded-full whitespace-nowrap">
                  {cat}
                </span>
              ))}
            </div>
          </div>
        );
      case 1: // Выбор напитка
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e] space-y-3">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 2 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Выбор в один клик</h4>
            </div>

            <div className="my-auto space-y-2">
              <button 
                onClick={() => setSelectedDrink('strawberry')}
                className={`w-full p-2.5 rounded-xl border text-left flex gap-3 items-center transition-all ${
                  selectedDrink === 'strawberry' ? 'bg-[#1d1d17] border-paradise-ochre' : 'bg-[#1c1c16] border-transparent'
                }`}
              >
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-rose-950 flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=150" alt="Strawberry" className="w-full h-full object-cover filter brightness-90" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h5 className="font-serif text-xs text-paradise-milk">Клубника-базилик лимонад</h5>
                  <span className="font-serif text-[11px] text-paradise-ochre">8.00 BYN</span>
                </div>
              </button>

              <button 
                onClick={() => setSelectedDrink('matcha')}
                className={`w-full p-2.5 rounded-xl border text-left flex gap-3 items-center transition-all ${
                  selectedDrink === 'matcha' ? 'bg-[#1d1d17] border-paradise-ochre' : 'bg-[#1c1c16] border-transparent'
                }`}
              >
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-emerald-950 flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=150" alt="Matcha" className="w-full h-full object-cover filter brightness-90" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h5 className="font-serif text-xs text-paradise-milk">Юдзу-матча тоник</h5>
                  <span className="font-serif text-[11px] text-paradise-ochre">9.50 BYN</span>
                </div>
              </button>
            </div>

            <p className="font-sans text-[10px] text-paradise-muted text-center">
              Коснитесь позиций выше, чтобы переключить выбор.
            </p>
          </div>
        );
      case 3: // Заказ (Финальный экран подтверждения)
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e] text-center">
            <div className="space-y-1 text-left">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 4 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Оформление заказа</h4>
            </div>

            <div className="my-auto space-y-4">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/5">
                <Check className="w-7 h-7 stroke-[2.5]" />
              </div>
              <div className="space-y-1">
                <h5 className="font-serif text-base text-paradise-milk">Готово!</h5>
                <p className="font-sans text-xs text-paradise-beige font-light leading-relaxed">
                  Ваш напиток добавлен в корзину
                </p>
              </div>
              <p className="font-mono text-[9px] text-paradise-muted uppercase tracking-wider bg-[#1c1c16] py-1 px-2.5 rounded border border-paradise-milk/5 inline-block">
                {selectedDrink === 'strawberry' ? 'Клубника-базилик лимонад' : 'Юдзу-матча тоник'}
              </p>
            </div>

            <button 
              onClick={() => setActiveStep(1)} 
              className="text-xs text-paradise-ochre hover:underline font-mono uppercase tracking-wider"
            >
              ← Назад в меню
            </button>
          </div>
        );
      case 2: // Просмотр состава (default)
      default:
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e] space-y-3">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 3 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Прозрачный состав</h4>
            </div>

            <div className="bg-[#1c1c16] p-3 rounded-xl border border-paradise-milk/5 space-y-2.5 my-auto">
              <div className="flex justify-between items-center border-b border-paradise-milk/5 pb-2">
                <h5 className="font-serif text-xs text-paradise-milk">
                  {selectedDrink === 'strawberry' ? 'Клубника-базилик лимонад' : 'Юдзу-матча тоник'}
                </h5>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              </div>
              
              <div className="space-y-1 text-[11px] font-light text-paradise-beige leading-relaxed">
                <p className="text-paradise-muted uppercase font-mono text-[9px] tracking-wider">ИНГРЕДИЕНТЫ:</p>
                <p className="font-sans">
                  {selectedDrink === 'strawberry' 
                    ? 'Свежая клубника, листья фиолетового базилика, свежевыжатый лимонный сок, очищенная содовая, тростниковый лед.' 
                    : 'Цитрусовый сок юдзу, премиальная органическая матча (Киото), классический тоник, колотый лед.'}
                </p>
              </div>

              <div className="flex justify-between text-[9px] font-mono text-paradise-muted border-t border-paradise-milk/5 pt-2">
                <span>КБЖУ:</span>
                <span className="text-paradise-ochre">
                  {selectedDrink === 'strawberry' 
                    ? '95 ккал / Б 0.2 / Ж 0 / У 22' 
                    : '110 ккал / Б 0.8 / Ж 0.1 / У 24'}
                </span>
              </div>
            </div>

            <button 
              onClick={() => setActiveStep(3)}
              className="w-full bg-paradise-ochre text-paradise-dark py-2 rounded-lg font-serif italic text-xs font-semibold shadow-md flex items-center justify-center gap-1.5"
            >
              <span>Заказать напиток</span>
            </button>
          </div>
        );
    }
  };

  return (
    <div id="drink-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#141410] border border-paradise-ochre/15 shadow-2xl overflow-hidden relative">
      
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-radial-gradient from-paradise-ochre/[0.02] via-transparent to-transparent pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-paradise-ochre" />
            02. ПУТЬ АВТОРСКИХ НАПИТКОВ
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-paradise-milk">
            Коллекция оригинальных вкусов
          </h2>
        </div>
      </div>

      {/* Main Interactive Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-12 my-6 items-stretch relative z-10">
        
        {/* Left Column: Categories and Scenario Steps */}
        <div className="w-full lg:w-7/12 flex flex-col justify-center space-y-5">
          {/* Custom categories visualization */}
          <div className="space-y-2">
            <span className="font-mono text-[9px] tracking-widest text-paradise-muted uppercase block font-semibold">
              КАТЕГОРИИ АВТОРСКОГО МЕНЮ:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {MENU_CATEGORIES.map((cat, i) => (
                <span 
                  key={i} 
                  className="bg-[#1c1c16] text-[10px] text-paradise-beige px-2.5 py-1 rounded-full border border-paradise-ochre/10 font-mono tracking-wide"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Steps List */}
          <div className="space-y-2 pt-2">
            <span className="font-mono text-[9px] tracking-widest text-paradise-muted uppercase block font-semibold">
              СЦЕНАРИЙ ГОСТЯ В ИНТЕРФЕЙСЕ (КОСНИТЕСЬ ЭТАПОВ):
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SCENARIO_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = activeStep === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveStep(idx);
                      if (idx !== 3) setIsOrdered(false);
                    }}
                    className={`text-left p-3.5 rounded-xl border transition-all duration-300 flex items-start gap-3.5 group select-none ${
                      isActive 
                        ? 'bg-paradise-dark border-paradise-ochre/40 shadow-lg scale-[1.01]' 
                        : 'bg-paradise-dark/25 border-transparent hover:border-paradise-ochre/15 hover:bg-paradise-dark/60'
                    }`}
                  >
                    <div className={`p-2 rounded-lg transition-colors flex-shrink-0 mt-0.5 ${
                      isActive ? 'bg-paradise-ochre text-paradise-dark' : 'bg-[#1c1c16] text-paradise-muted group-hover:text-paradise-beige'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="space-y-1">
                      <span className={`font-serif text-sm transition-colors font-light block ${
                        isActive ? 'text-paradise-ochre' : 'text-paradise-milk'
                      }`}>
                        {step.number}. {step.title}
                      </span>
                      <p className="font-sans text-[11px] text-paradise-muted font-light leading-relaxed line-clamp-2">
                        {step.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Simulated Mobile Device */}
        <div className="w-full lg:w-5/12 flex items-center justify-center p-2">
          <div className="relative w-full max-w-[290px] aspect-[9/18] bg-black rounded-[42px] border-4 border-[#2b2b24] shadow-2xl p-3 flex flex-col overflow-hidden">
            {/* Top Speaker pill */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30 flex items-center justify-center">
              <div className="w-8 h-1 bg-[#2b2b24] rounded-full" />
            </div>

            {/* Inner display with custom transitions */}
            <div className="flex-1 bg-[#12120e] rounded-[32px] overflow-hidden relative z-10 pt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep + '-' + selectedDrink}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="h-full"
                >
                  {renderPhonePreview()}
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Bottom device pill */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-paradise-milk/25 rounded-full z-30" />
          </div>
        </div>

      </div>

      {/* Slide footer */}
      <div className="text-[11px] font-mono text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-3 flex justify-between items-center relative z-10">
        <span>АВТОРСКИЕ НАПИТКИ — ИНДИВИДУАЛЬНОСТЬ В КАЖДОМ ГЛОТКЕ</span>
        <span>РАСТЕМ ЧЕРЕЗ СЕЗОНЫ</span>
      </div>

    </div>
  );
}
