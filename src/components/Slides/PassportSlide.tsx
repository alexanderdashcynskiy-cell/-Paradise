import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Gift, Download, Star, Sparkles } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface Stamp {
  id: string;
  country: string;
  city: string;
  date: string;
  color: string;
  rotation: number;
}

const STAMPS_DATA: Stamp[] = [
  { id: 'colombia', country: 'COLOMBIA', city: 'HUILA CAUCA', date: '30 JUN 2026', color: '#c39b62', rotation: -8 },
  { id: 'kenya', country: 'KENYA', city: 'NYERI HILL', date: '28 JUN 2026', color: '#e07a5f', rotation: 12 },
  { id: 'ethiopia', country: 'ETHIOPIA', city: 'YIRGACHEFFE', date: '15 MAY 2026', color: '#3d5a80', rotation: -5 },
  { id: 'sumatra', country: 'SUMATRA', city: 'KERINCI', date: '04 APR 2026', color: '#2a9d8f', rotation: 15 }
];

export default function PassportSlide() {
  const [activeTab, setActiveTab] = useState<'passport' | 'loyalty'>('passport');
  
  // Stamps collection state
  const [collectedStamps, setCollectedStamps] = useState<string[]>(['colombia', 'kenya']);

  const handleToggleStamp = (id: string) => {
    setCollectedStamps(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  // PDF Passport Generator
  const generatePassportPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a6' // Pocket book size (105x148mm)
    });

    // 1. Cover Page - Vintage Leather Background
    doc.setFillColor(34, 32, 26); // Deep warm slate / black
    doc.rect(0, 0, 105, 148, 'F');

    // Ornamental gold border
    doc.setDrawColor(195, 155, 98); // paradise-ochre
    doc.setLineWidth(0.6);
    doc.rect(5, 5, 95, 138);
    doc.rect(6.5, 6.5, 92, 135);

    // Embossed Emblem
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(195, 155, 98);
    doc.text('PARADISE COFFEE REPUBLIC', 52.5, 25, { align: 'center' });

    doc.setFont('times', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(150, 140, 120);
    doc.text('• PREMIUM SPECIALTY ROASTERS •', 52.5, 30, { align: 'center' });

    // Middle Emblem (Star/Compass symbol drawing)
    doc.setLineWidth(0.3);
    doc.ellipse(52.5, 58, 12, 12);
    doc.line(52.5, 42, 52.5, 74);
    doc.line(36.5, 58, 68.5, 58);
    doc.text('N', 52.5, 41, { align: 'center' });
    doc.text('S', 52.5, 77, { align: 'center' });

    doc.setFont('times', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(195, 155, 98);
    doc.text('PASSPORT', 52.5, 96, { align: 'center' });
    
    doc.setFont('times', 'italic');
    doc.setFontSize(11);
    doc.setTextColor(195, 155, 98);
    doc.text('КОФЕЙНЫЙ ЗАГРАНПАСПОРТ', 52.5, 103, { align: 'center' });

    // Owner details at bottom of cover
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(180, 170, 150);
    doc.text('HOLDER / ВЛАДЕЛЕЦ: ALEXANDER D.', 52.5, 124, { align: 'center' });
    doc.text(`STAMPS / ШТАМПОВ: ${collectedStamps.length} из 4`, 52.5, 129, { align: 'center' });

    // Page 2: Inside Stamps Grid
    doc.addPage();
    doc.setFillColor(249, 246, 240); // Premium off-white / book page color
    doc.rect(0, 0, 105, 148, 'F');

    // Page border
    doc.setDrawColor(210, 200, 185);
    doc.setLineWidth(0.4);
    doc.rect(5, 5, 95, 138);

    doc.setFont('times', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(40, 40, 35);
    doc.text('VISAS & STAMPS / ВИЗЫ И ОТМЕТКИ', 52.5, 16, { align: 'center' });
    doc.line(15, 20, 90, 20);

    // Draw Stamps Grid
    STAMPS_DATA.forEach((stamp, idx) => {
      const isStamped = collectedStamps.includes(stamp.id);
      
      // Calculate row & col positions
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 12 + col * 44;
      const y = 28 + row * 46;

      // Draw box boundary
      doc.setDrawColor(220, 215, 205);
      doc.setLineWidth(0.2);
      doc.setFillColor(255, 255, 255);
      doc.rect(x, y, 36, 36, 'FD');

      if (isStamped) {
        // Draw Stamp Art
        doc.setDrawColor(195, 155, 98);
        doc.setLineWidth(0.6);
        doc.ellipse(x + 18, y + 18, 14, 14);
        
        doc.setLineWidth(0.15);
        doc.ellipse(x + 18, y + 18, 12, 12);

        doc.setFont('times', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(195, 155, 98);
        doc.text(stamp.country, x + 18, y + 15, { align: 'center' });

        doc.setFont('times', 'normal');
        doc.setFontSize(5);
        doc.text(stamp.city, x + 18, y + 21, { align: 'center' });
        doc.text(stamp.date, x + 18, y + 26, { align: 'center' });
      } else {
        // Draw Empty Placeholder
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(16);
        doc.setTextColor(210, 205, 195);
        doc.text('+', x + 18, y + 17, { align: 'center' });

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6);
        doc.setTextColor(180, 175, 165);
        doc.text(stamp.country, x + 18, y + 25, { align: 'center' });
      }
    });

    // Page 2 Footer
    doc.setFont('times', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(140, 135, 125);
    doc.text('PARADISE SPECIALTY COFFEE EXPERIENCE', 52.5, 136, { align: 'center' });

    // Save PDF file
    doc.save('Paradise_Guest_Passport.pdf');
  };

  return (
    <div id="passport-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#1d1d17] border border-paradise-ochre/15 shadow-2xl overflow-hidden relative">
      
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-paradise-ochre/[0.01] rounded-full blur-3xl pointer-events-none" />

      {/* Slide Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-paradise-milk/5 pb-4 relative z-10">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-paradise-ochre" />
            08 / КОФЕЙНЫЙ ПАСПОРТ
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-paradise-milk">
            Удержание и Программа лояльности
          </h2>
        </div>
        <button 
          onClick={generatePassportPDF}
          className="flex items-center gap-2 bg-paradise-ochre hover:bg-paradise-beige text-paradise-dark text-xs font-serif italic font-semibold px-4 py-2.5 rounded-xl transition-all shadow-lg active:scale-97 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Скачать паспорт (PDF)</span>
        </button>
      </div>

      {/* Ecosystem Interactive Demonstration Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-12 my-6 items-stretch relative z-10">
        
        {/* Left: Tab choices and detailed text info */}
        <div className="w-full lg:w-7/12 flex flex-col justify-center space-y-5">
          <p className="font-mono text-[9px] tracking-widest text-paradise-muted uppercase">
            ВЫБЕРИТЕ ФУНКЦИЮ ДЛЯ ТЕСТИРОВАНИЯ ИНТЕРФЕЙСА:
          </p>

          <div className="flex flex-col gap-3">
            {/* Tab 2: Stamp Passport */}
            <button
              onClick={() => setActiveTab('passport')}
              className={`text-left p-3.5 rounded-xl border transition-all duration-300 flex items-start gap-4 select-none ${
                activeTab === 'passport' 
                  ? 'bg-paradise-dark border-paradise-ochre/40 shadow-lg scale-[1.01]' 
                  : 'bg-paradise-dark/20 border-transparent hover:border-paradise-ochre/15 hover:bg-paradise-dark/60'
              }`}
            >
              <div className={`p-2.5 rounded-lg transition-colors flex-shrink-0 mt-0.5 ${
                activeTab === 'passport' ? 'bg-paradise-ochre text-paradise-dark' : 'bg-[#1c1c16] text-paradise-muted'
              }`}>
                <Award className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-base text-paradise-milk">Цифровой Кофейный Паспорт</h3>
                <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                  Геймификация лояльности. Гость собирает штампы за каждую открытую страну, превращая рутину в личный кофейный рекорд.
                </p>
              </div>
            </button>

            {/* Tab 3: Loyalty Level progress */}
            <button
              onClick={() => setActiveTab('loyalty')}
              className={`text-left p-3.5 rounded-xl border transition-all duration-300 flex items-start gap-4 select-none ${
                activeTab === 'loyalty' 
                  ? 'bg-paradise-dark border-paradise-ochre/40 shadow-lg scale-[1.01]' 
                  : 'bg-paradise-dark/20 border-transparent hover:border-paradise-ochre/15 hover:bg-paradise-dark/60'
              }`}
            >
              <div className={`p-2.5 rounded-lg transition-colors flex-shrink-0 mt-0.5 ${
                activeTab === 'loyalty' ? 'bg-paradise-ochre text-paradise-dark' : 'bg-[#1c1c16] text-paradise-muted'
              }`}>
                <Gift className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-base text-paradise-milk">Программа лояльности</h3>
                <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                  Наглядный прогресс-бар статуса клиента (Уровень «Любитель» ➔ 7 чашек до «Знатока») с автоматическим начислением бонусов.
                </p>
              </div>
            </button>
          </div>

          <div className="p-4 rounded-xl bg-paradise-ochre/5 border border-paradise-ochre/15 flex items-start gap-3">
            <span className="text-paradise-ochre text-base mt-0.5">💡</span>
            <div className="space-y-0.5">
              <p className="font-sans text-xs text-paradise-milk font-semibold">Бизнес-эффект для директора:</p>
              <p className="font-sans text-xs text-paradise-beige/95 font-light leading-relaxed">
                Превращение рутинной покупки кофе в коллекционирование. Гости вовлекаются в игру, пробуют новые дорогие сорта ради штампов и чаще возвращаются именно к вам, увеличивая пожизненную ценность клиента (LTV) на 35%.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Immersive Smartphone Device Layout */}
        <div className="w-full lg:w-5/12 flex items-center justify-center p-2">
          <div className="relative w-full max-w-[290px] aspect-[9/18] bg-black rounded-[42px] border-4 border-[#2b2b24] shadow-2xl p-3 flex flex-col overflow-hidden">
            {/* Top Speaker pill */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30 flex items-center justify-center">
              <div className="w-8 h-1 bg-[#2b2b24] rounded-full" />
            </div>

            {/* Inner display screen */}
            <div className="flex-1 bg-[#12120e] rounded-[32px] overflow-hidden relative z-10 pt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="h-full flex flex-col justify-between p-4"
                >
                  {/* Passport Tab rendering */}
                  {activeTab === 'passport' && (
                    <div className="h-full flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ИНТЕРФЕЙС / ПАСПОРТ</span>
                        <h4 className="font-serif text-xs sm:text-sm text-paradise-milk">Коллекция штампов</h4>
                      </div>

                      <div className="grid grid-cols-2 gap-2 my-auto">
                        {STAMPS_DATA.map((stamp) => {
                          const isCollected = collectedStamps.includes(stamp.id);
                          return (
                            <button
                              key={stamp.id}
                              onClick={() => handleToggleStamp(stamp.id)}
                              className="relative aspect-square bg-[#1c1c16] rounded-xl border border-paradise-milk/5 hover:border-paradise-ochre/20 transition-colors flex flex-col items-center justify-center p-2 text-center select-none"
                            >
                              {isCollected ? (
                                <motion.div
                                  initial={{ scale: 0.5, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 0.95 }}
                                  className="space-y-0.5 text-[#c39b62]"
                                >
                                  <Award className="w-6 h-6 mx-auto stroke-[1.5]" />
                                  <p className="font-serif text-[9px] font-bold tracking-tight">{stamp.country}</p>
                                  <p className="font-mono text-[7px] text-paradise-muted/80">{stamp.date.split(' ')[1]} {stamp.date.split(' ')[2]}</p>
                                </motion.div>
                              ) : (
                                <div className="space-y-1 text-paradise-muted/60">
                                  <span className="text-sm font-light font-mono block">+</span>
                                  <p className="font-serif text-[9px]">{stamp.country}</p>
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <p className="font-sans text-[9px] text-paradise-muted leading-snug text-center">
                        <strong>Интерактив:</strong> Нажимайте на ячейки выше, чтобы добавить/убрать штампы.
                      </p>
                    </div>
                  )}

                  {/* Loyalty Tab rendering */}
                  {activeTab === 'loyalty' && (
                    <div className="h-full flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">ИНТЕРФЕЙС / ЛОЯЛЬНОСТЬ</span>
                        <h4 className="font-serif text-sm text-paradise-milk">Ваш статус</h4>
                      </div>

                      <div className="bg-[#1c1c16] p-3 rounded-xl border border-paradise-milk/5 my-auto space-y-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="font-mono text-[8px] text-paradise-ochre uppercase font-bold block">ТЕКУЩИЙ УРОВЕНЬ</span>
                            <h5 className="font-serif text-xs text-paradise-milk">Любитель (Level 1)</h5>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-paradise-ochre/10 flex items-center justify-center border border-paradise-ochre/20">
                            <Star className="w-4 h-4 text-paradise-ochre fill-paradise-ochre/25" />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between font-mono text-[8px] text-paradise-muted">
                            <span>ПРОГРЕСС: 3 / 10 ЧАШЕК</span>
                            <span>ДО ЗНАТОКА: 7</span>
                          </div>
                          <div className="h-2 w-full bg-paradise-dark rounded-full overflow-hidden border border-paradise-milk/5">
                            <div className="h-full bg-paradise-ochre rounded-full" style={{ width: '30%' }} />
                          </div>
                        </div>

                        <p className="font-sans text-[10px] text-paradise-muted font-light leading-normal">
                          Автоматически начислим скидку 10% на все заказы при переходе на уровень «Знаток».
                        </p>
                      </div>

                      <div className="bg-paradise-ochre/5 border border-paradise-ochre/20 rounded-lg p-2 flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-paradise-ochre" />
                        <span className="font-sans text-[9px] text-paradise-beige leading-snug">Следующая награда: Бесплатный десерт</span>
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom device pill */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-paradise-milk/25 rounded-full z-30" />
          </div>
        </div>

      </div>

      {/* Slide Footer */}
      <div className="text-[11px] font-mono text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-3 flex justify-between items-center relative z-10">
        <span>ЭКОСИСТЕМА ПОВТОРНЫХ ПРОДАЖ</span>
        <span>РАСТЕМ ВМЕСТЕ С КЛИЕНТАМИ</span>
      </div>

    </div>
  );
}
