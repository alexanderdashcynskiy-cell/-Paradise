import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QrCode, Compass, Sparkles, ShoppingBag } from 'lucide-react';

interface JourneyStep {
  number: string;
  title: string;
  description: string;
  subDescription: string;
  icon: any;
}

const STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Сканирование QR-кода',
    description: 'Гость садится за столик кофейни и видит изящную деревянную или латунную подставку.',
    subDescription: 'Никаких скачиваний тяжелых приложений. Простой нативный жест открывает интерактивный мир в Telegram за 1 секунду.',
    icon: QrCode
  },
  {
    number: '02',
    title: 'Погружение в Атлас',
    description: 'Перед глазами гостя раскрывается роскошный цифровой глянец с живой картой мира.',
    subDescription: 'Он видит, откуда приехало зерно, читает заметки бариста о климате плантации и вкусовых нотах (дескрипторах).',
    icon: Compass
  },
  {
    number: '03',
    title: 'Заказ в один клик',
    description: 'Выбрав не просто напиток, а целую историю, гость нажимает кнопку заказа.',
    subDescription: 'Атлас ненавязчиво предлагает идеально подходящий круассан или десерт и отправляет заказ прямо на барную стойку.',
    icon: ShoppingBag
  }
];

export default function JourneySlide() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div id="journey-slide" className="w-full h-full min-h-[500px] lg:h-[75vh] flex flex-col lg:flex-row overflow-hidden rounded-2xl bg-[#1d1d17] border border-paradise-ochre/10 shadow-2xl">
      
      {/* Left Column: Visual context (Phone in hand at cafe table) */}
      <div className="w-full lg:w-5/12 relative h-48 lg:h-full bg-[#151510]">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200" 
          alt="Guest using smartphone at cafe table with coffee"
          className="w-full h-full object-cover object-center filter brightness-75 contrast-95"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark via-paradise-dark/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-paradise-dark" />
        
        {/* Real-time simulation UI popup in the visual column */}
        <div className="absolute bottom-6 left-6 right-6 lg:bottom-12 lg:left-12 lg:right-6 bg-paradise-dark/90 backdrop-blur-md p-5 rounded-xl border border-paradise-ochre/25 max-w-sm">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-paradise-ochre w-4 h-4" />
            <span className="font-mono text-[10px] uppercase text-paradise-ochre tracking-widest">Цифровой ритуал</span>
          </div>
          <p className="font-serif text-sm italic text-paradise-milk">
            «Всего 30 секунд отделяют сканирование QR-кода от первого осознанного глотка спешелти кофе»
          </p>
        </div>
      </div>

      {/* Right Column: Step-by-Step Interactive Timeline */}
      <div className="w-full lg:w-7/12 flex flex-col justify-between p-6 md:p-10 lg:p-14">
        
        <div className="space-y-3">
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-paradise-ochre" />
            03 / ПУТЬ ГОСТЯ
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-paradise-milk">
            Путешествие гостя: 3 простых шага
          </h2>
        </div>

        {/* Timeline lists */}
        <div className="my-6 space-y-4">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeStep === idx;
            return (
              <div 
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`group cursor-pointer transition-all duration-300 p-4 rounded-xl border flex gap-4 items-start ${
                  isSelected 
                    ? 'bg-paradise-dark border-paradise-ochre/40 shadow-lg' 
                    : 'bg-[#21211b]/35 border-transparent hover:border-paradise-ochre/15'
                }`}
              >
                <div className={`p-2 rounded-lg transition-colors ${
                  isSelected ? 'bg-paradise-ochre text-paradise-dark' : 'bg-paradise-dark text-paradise-muted group-hover:text-paradise-beige'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-center">
                    <h3 className={`font-serif text-base sm:text-lg transition-colors ${
                      isSelected ? 'text-paradise-ochre' : 'text-paradise-milk'
                    }`}>
                      {step.title}
                    </h3>
                    <span className="font-mono text-xs text-paradise-muted/60">{step.number}</span>
                  </div>
                  
                  <p className="font-sans text-xs sm:text-sm text-paradise-beige/80 font-light">
                    {step.description}
                  </p>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.p 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 0.9 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="font-sans text-xs text-paradise-muted mt-2 border-t border-paradise-milk/5 pt-2 font-light leading-relaxed"
                      >
                        {step.subDescription}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Note */}
        <div className="border-t border-paradise-milk/5 pt-4 flex justify-between items-center">
          <span className="font-mono text-[10px] text-paradise-muted uppercase tracking-widest">
            нажмите на любой шаг для подробностей
          </span>
          <div className="flex gap-1">
            {STEPS.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${activeStep === idx ? 'w-4 bg-paradise-ochre' : 'bg-paradise-muted/40'}`}
              />
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
