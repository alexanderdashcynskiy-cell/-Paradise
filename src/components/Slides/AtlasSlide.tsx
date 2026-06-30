import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Compass, Globe, User, Coffee, Award, ChevronRight } from 'lucide-react';

export default function AtlasSlide() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const SCENARIO_STEPS = [
    {
      id: 'map',
      number: '1',
      title: 'Карта мира',
      description: 'Интерактивный выбор региона на цифровой карте.',
      icon: Globe
    },
    {
      id: 'country',
      number: '2',
      title: 'Выбор страны',
      description: 'Погружение в климат и особенности терруара (например, Колумбия).',
      icon: Compass
    },
    {
      id: 'region',
      number: '3',
      title: 'Узнаем регион',
      description: 'Детальные характеристики лота (Уила Каука, высота 1700–1900 м, мытая обработка, разновидность Катурра).',
      icon: MapPin
    },
    {
      id: 'farmer',
      number: '4',
      title: 'История фермера',
      description: 'Знакомство с человеком, который вырастил это зерно (Фермер Хайме Руис).',
      icon: User
    },
    {
      id: 'drinks',
      number: '5',
      title: 'Напитки из зерна',
      description: 'Выбор формата заваривания (Флэт Уайт, Фильтр) с описанием вкуса и ценой.',
      icon: Coffee
    },
    {
      id: 'passport',
      number: '6',
      title: 'Кофейный паспорт',
      description: 'Начисление цифрового штампа в коллекцию гостя.',
      icon: Award
    }
  ];

  // Helper render for the smartphone preview based on selected step
  const renderPhonePreview = () => {
    switch (activeStep) {
      case 0: // Карта мира
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e]">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 1 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Интерактивный Атлас</h4>
            </div>
            
            <div className="my-auto relative h-40 border border-paradise-milk/5 rounded-lg bg-[#1a1a14]/60 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                backgroundImage: 'radial-gradient(#eab308 1px, transparent 1px)',
                backgroundSize: '12px 12px'
              }} />
              <Compass className="absolute w-12 h-12 text-paradise-ochre/10 stroke-[1]" />
              
              {/* Fake pins */}
              <div className="absolute top-1/3 left-1/4 animate-bounce">
                <MapPin className="w-5 h-5 text-paradise-ochre" />
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-paradise-dark text-[9px] px-1 border border-paradise-ochre/20 rounded font-mono text-paradise-milk">Колумбия</span>
              </div>
              <div className="absolute bottom-1/3 right-1/4 opacity-40">
                <MapPin className="w-4 h-4 text-paradise-ochre" />
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-paradise-dark text-[8px] px-1 border border-paradise-milk/10 rounded font-mono text-paradise-muted">Эфиопия</span>
              </div>
            </div>

            <p className="font-sans text-[11px] text-paradise-muted leading-relaxed text-center">
              Гость легким касанием пальца выбирает точку на стильной темной карте кофейных регионов мира.
            </p>
          </div>
        );
      case 1: // Выбор страны
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e] space-y-3">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 2 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Страна происхождения: Колумбия</h4>
            </div>

            <div className="my-auto rounded-xl overflow-hidden border border-paradise-ochre/15 bg-[#1c1c16] relative aspect-[16/9]">
              <img 
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400" 
                alt="Colombia Terroir" 
                className="w-full h-full object-cover filter brightness-[0.75] contrast-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark to-transparent" />
              <div className="absolute bottom-2 left-3">
                <span className="font-mono text-[8px] text-paradise-ochre uppercase block">ТЕРРУАР</span>
                <span className="font-serif text-xs text-paradise-milk">Анды, Вулканическая почва</span>
              </div>
            </div>

            <div className="space-y-1 bg-[#1c1c16] p-2.5 rounded-lg border border-paradise-milk/5 text-[11px]">
              <div className="flex justify-between text-paradise-muted">
                <span>Климат:</span>
                <span className="text-paradise-milk">Тропический высокогорный</span>
              </div>
              <div className="flex justify-between text-paradise-muted">
                <span>Влажность:</span>
                <span className="text-paradise-milk">72% (Умеренная)</span>
              </div>
            </div>
          </div>
        );
      case 2: // Узнаем регион
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e] space-y-3">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 3 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Регион: Уила Каука</h4>
            </div>

            <div className="bg-[#1c1c16] p-3 rounded-xl border border-paradise-ochre/20 space-y-2">
              <div className="flex justify-between items-baseline border-b border-paradise-milk/5 pb-1.5">
                <span className="font-sans text-[11px] text-paradise-muted">Высота:</span>
                <span className="font-serif text-xs italic text-paradise-ochre">1700–1900 м</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-paradise-milk/5 pb-1.5">
                <span className="font-sans text-[11px] text-paradise-muted">Обработка:</span>
                <span className="font-sans text-xs text-paradise-milk">Мытая (Washed)</span>
              </div>
              <div className="flex justify-between items-baseline pb-0.5">
                <span className="font-sans text-[11px] text-paradise-muted">Разновидность:</span>
                <span className="font-serif text-xs italic text-paradise-milk">Катурра (Caturra)</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              <span className="text-[9px] bg-paradise-ochre/5 border border-paradise-ochre/25 text-paradise-ochre px-2 py-0.5 rounded font-mono">✦ Карамель</span>
              <span className="text-[9px] bg-paradise-ochre/5 border border-paradise-ochre/25 text-paradise-ochre px-2 py-0.5 rounded font-mono">✦ Красное яблоко</span>
              <span className="text-[9px] bg-paradise-ochre/5 border border-paradise-ochre/25 text-paradise-ochre px-2 py-0.5 rounded font-mono">✦ Шоколад</span>
            </div>
          </div>
        );
      case 3: // История фермера
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e] space-y-3">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 4 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Знакомство с фермером</h4>
            </div>

            <div className="bg-[#1c1c16] p-3 rounded-xl border border-paradise-milk/5 flex gap-3 items-center">
              <img 
                src="https://images.unsplash.com/photo-1595981267035-7b04ec824f4e?auto=format&fit=crop&q=80&w=200" 
                alt="Farmer Jaime" 
                className="w-12 h-12 rounded-full object-cover border border-paradise-ochre/30"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-0.5">
                <span className="font-mono text-[8px] text-paradise-ochre uppercase font-semibold">ФЕРМЕР</span>
                <h5 className="font-serif text-sm text-paradise-milk leading-none">Хайме Руис</h5>
                <span className="font-sans text-[10px] text-paradise-muted">Финка Эль Парасо</span>
              </div>
            </div>

            <p className="font-serif text-xs italic text-paradise-beige leading-relaxed font-light">
              «Уже в третьем поколении моя семья ухаживает за деревьями на склонах Уила. Благодаря мытой обработке, наш лот раскрывается невероятной чистотой карамели»
            </p>
          </div>
        );
      case 4: // Напитки из зерна
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e] space-y-3">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 5 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Выбор заваривания</h4>
            </div>

            <div className="space-y-2">
              <div className="p-2.5 rounded-lg bg-[#1c1c16] border border-paradise-ochre/20 flex justify-between items-center text-xs">
                <div>
                  <p className="font-serif text-paradise-milk">Фильтр-кофе (V60)</p>
                  <p className="font-mono text-[9px] text-paradise-muted">Карамель, Яблоко • 200мл</p>
                </div>
                <span className="font-serif text-paradise-ochre text-xs">6.50 BYN</span>
              </div>

              <div className="p-2.5 rounded-lg bg-[#1c1c16] border border-paradise-milk/5 flex justify-between items-center text-xs opacity-75">
                <div>
                  <p className="font-serif text-paradise-milk">Флэт Уайт (Flat White)</p>
                  <p className="font-mono text-[9px] text-paradise-muted">Шоколадный бисквит • 180мл</p>
                </div>
                <span className="font-serif text-paradise-milk text-xs">7.50 BYN</span>
              </div>
            </div>

            <button className="w-full bg-paradise-ochre text-paradise-dark py-2 rounded-lg font-serif italic text-xs font-semibold shadow-md">
              Выбрать этот формат
            </button>
          </div>
        );
      case 5: // Кофейный паспорт
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-[#12120e] text-center">
            <div className="space-y-1 text-left">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ШАГ 6 / ИНТЕРФЕЙС</span>
              <h4 className="font-serif text-sm text-paradise-milk">Открыта новая страна!</h4>
            </div>

            <div className="my-auto space-y-3">
              {/* Spinning Golden Stamp */}
              <motion.div 
                animate={{ rotate: [0, 360], scale: [0.9, 1.05, 0.95] }}
                transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                className="w-20 h-20 rounded-full border-2 border-dashed border-paradise-ochre/60 flex flex-col items-center justify-center mx-auto"
              >
                <Award className="w-8 h-8 text-paradise-ochre" />
                <span className="font-mono text-[7px] tracking-widest uppercase text-paradise-ochre font-semibold mt-0.5">PASSPORT</span>
              </motion.div>

              <div>
                <h5 className="font-serif text-sm text-paradise-milk">Штамп «Колумбия» получен!</h5>
                <p className="font-mono text-[9px] text-paradise-muted uppercase tracking-widest mt-0.5">ВЫ ОТКРЫЛИ 1 / 4 СТРАН АТЛАСА</p>
              </div>
            </div>

            <p className="font-sans text-[10px] text-paradise-muted leading-relaxed">
              Цифровой паспорт лояльности автоматически начисляет штамп, вовлекая гостя в увлекательный игровой сбор.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div id="atlas-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#141410] border border-paradise-ochre/15 shadow-2xl overflow-hidden relative">
      
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-radial-gradient from-paradise-ochre/[0.02] via-transparent to-transparent pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-paradise-ochre" />
            01. ПУТЬ АТЛАСА ЗЕРНА
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-paradise-milk">
            Путешествие в происхождение
          </h2>
        </div>
      </div>

      {/* Interactive Scenario & Device Preview */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-12 my-6 items-stretch relative z-10">
        
        {/* Left: Step-by-Step Scenario Lists */}
        <div className="w-full lg:w-7/12 flex flex-col justify-center space-y-3 max-w-2xl">
          <p className="font-mono text-[9px] tracking-widest text-paradise-muted uppercase mb-1">
            СЦЕНАРИЙ ГОСТЯ В ИНТЕРФЕЙСЕ (КОСНИТЕСЬ ЭТАПОВ ДЛЯ ТЕСТА):
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SCENARIO_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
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
                    <div className="flex justify-between items-baseline">
                      <span className={`font-serif text-sm transition-colors font-light ${
                        isActive ? 'text-paradise-ochre' : 'text-paradise-milk'
                      }`}>
                        {step.number}. {step.title}
                      </span>
                    </div>
                    <p className="font-sans text-[11px] text-paradise-muted font-light leading-relaxed line-clamp-2">
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Simulated Mobile Device View */}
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
                  key={activeStep}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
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
        <span>АТЛАС ЗЕРНА — ПОЛНОЕ ПОГРУЖЕНИЕ В КОРНИ КОФЕ</span>
        <span>РАСТЕМ ЧЕРЕЗ ИСТОРИИ</span>
      </div>

    </div>
  );
}
