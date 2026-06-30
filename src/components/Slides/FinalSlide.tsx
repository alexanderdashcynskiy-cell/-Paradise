import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, CheckCircle2, ChevronRight, MessageSquare, Coffee, Sparkles } from 'lucide-react';

export default function FinalSlide() {
  const [formData, setFormData] = useState({ name: '', phone: '', company: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsLoading(true);
    // Simulate API request to server
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <div id="final-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#141410] border-2 border-paradise-ochre/30 shadow-2xl overflow-hidden relative">
      
      {/* Background radial accent */}
      <div className="absolute inset-0 bg-radial-gradient from-paradise-ochre/[0.04] via-transparent to-transparent pointer-events-none" />

      {/* Slide Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-paradise-milk/5 relative z-10">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <Coffee className="w-3.5 h-3.5" />
            09 / ФИНАЛЬНОЕ ПРЕДЛОЖЕНИЕ
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-paradise-milk">
            Создадим цифровой опыт, который полюбят ваши гости?
          </h2>
        </div>
      </div>

      {/* Split visual & contact form */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-12 my-6 items-center relative z-10">
        
        {/* Left Side: Elegant Pitch points */}
        <div className="w-full lg:w-1/2 space-y-6">
          <p className="font-serif text-xl sm:text-2xl italic text-paradise-ochre font-light leading-relaxed">
            «Мы готовы развернуть эту экосистему и полностью связать её с вашей кассой за 1 месяц, не останавливая работу точек»
          </p>
          
          <div className="space-y-4">
            <h4 className="font-mono text-xs tracking-widest text-paradise-muted uppercase">ГРАФИК ВНЕДРЕНИЯ ЭКОСИСТЕМЫ:</h4>
            
            <div className="space-y-3">
              <div className="flex gap-3.5 items-start">
                <div className="w-6 h-6 rounded-full bg-paradise-ochre/10 border border-paradise-ochre/25 text-paradise-ochre flex items-center justify-center font-mono text-[10px] flex-shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h5 className="font-serif text-sm font-light text-paradise-milk">Этап 1: Дизайн и кастомизация (Неделя 1-2)</h5>
                  <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                    Кастомизируем шрифты (Cormorant Garamond), настраиваем цветовую палитру под бренд-бук, загружаем фотографии плантаций и истории бариста.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="w-6 h-6 rounded-full bg-paradise-ochre/10 border border-paradise-ochre/25 text-paradise-ochre flex items-center justify-center font-mono text-[10px] flex-shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h5 className="font-serif text-sm font-light text-paradise-milk">Этап 2: Интеграция кассы и меню (Неделя 3)</h5>
                  <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                    Настраиваем синхронизацию цен, остатков десертов и сиропов с IIKO, r-keeper или вашей POS-системой в реальном времени.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="w-6 h-6 rounded-full bg-paradise-ochre/10 border border-paradise-ochre/25 text-paradise-ochre flex items-center justify-center font-mono text-[10px] flex-shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h5 className="font-serif text-sm font-light text-paradise-milk">Этап 3: Запуск и полиграфия (Неделя 4)</h5>
                  <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                    Предоставляем макеты тейбл-тентов и наклеек с дизайнерскими QR-кодами, обучаем персонал, запускаем систему на точках.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive discussing/lead form */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-full max-w-[420px] bg-paradise-dark rounded-2xl border border-paradise-ochre/20 p-6 md:p-8 shadow-2xl relative">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="text-center pb-2">
                    <span className="font-mono text-[10px] text-paradise-ochre tracking-widest uppercase">ОБСУДИТЬ ПРОЕКТ С НАМИ</span>
                    <h3 className="font-serif text-lg text-paradise-milk mt-1 font-light">Свяжитесь для запуска пилота</h3>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-paradise-muted uppercase tracking-wider block">Имя представителя</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                      placeholder="Иван Иванов" 
                      className="w-full bg-[#1c1c16] border border-paradise-ochre/20 rounded-xl px-4 py-2.5 font-sans text-sm text-paradise-milk placeholder:text-paradise-muted/50 focus:border-paradise-ochre focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-paradise-muted uppercase tracking-wider block">Телефон / Telegram</label>
                    <input 
                      type="text" 
                      required
                      value={formData.phone}
                      onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                      placeholder="+7 (999) 000-00-00 или @username" 
                      className="w-full bg-[#1c1c16] border border-paradise-ochre/20 rounded-xl px-4 py-2.5 font-sans text-sm text-paradise-milk placeholder:text-paradise-muted/50 focus:border-paradise-ochre focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-paradise-muted uppercase tracking-wider block">Название кофейни / сети</label>
                    <input 
                      type="text" 
                      value={formData.company}
                      onChange={e => setFormData(p => ({ ...p, company: e.target.value }))}
                      placeholder="Сеть кофейни Paradise Coffee" 
                      className="w-full bg-[#1c1c16] border border-paradise-ochre/20 rounded-xl px-4 py-2.5 font-sans text-sm text-paradise-milk placeholder:text-paradise-muted/50 focus:border-paradise-ochre focus:outline-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-paradise-ochre text-paradise-dark hover:bg-paradise-beige font-serif italic text-sm py-3 rounded-xl flex items-center justify-center gap-2 font-medium shadow-lg transition-all active:scale-98 mt-4 disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {isLoading ? (
                      <span>Отправка...</span>
                    ) : (
                      <>
                        <span>Обсудить проект</span>
                        <ChevronRight className="w-4 h-4 stroke-[3]" />
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-paradise-muted/80 text-center font-light leading-relaxed">
                    * Нажимая кнопку, вы соглашаетесь на обработку данных для составления индивидуального расчета окупаемости.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-5"
                >
                  <div className="w-16 h-16 bg-paradise-ochre/10 rounded-full border border-paradise-ochre/30 flex items-center justify-center mx-auto text-paradise-ochre">
                    <CheckCircle2 className="w-8 h-8 stroke-[1.5]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-xl text-paradise-milk">Ваша заявка принята!</h3>
                    <p className="font-sans text-xs text-paradise-beige leading-relaxed font-light">
                      Спасибо, <strong className="text-paradise-ochre font-medium">{formData.name}</strong>. Мы уже готовим индивидуальный макет и демонстрационный атлас для <span className="text-paradise-milk underline decoration-paradise-ochre/20">{formData.company || 'кофейни Paradise'}</span>.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#21211b] border border-paradise-ochre/15 text-left text-xs text-paradise-muted space-y-2">
                    <p className="font-mono text-[9px] text-paradise-ochre uppercase tracking-wider font-semibold">НАШИ ДАЛЬНЕЙШИЕ ДЕЙСТВИЯ:</p>
                    <p>1. Свяжемся с вами в Telegram/Телефону в течение 15 минут.</p>
                    <p>2. Согласуем демо-версию Web-App на базе вашего текущего меню.</p>
                    <p>3. Покажем, как именно вырастет прибыль вашей сети.</p>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', phone: '', company: '' });
                    }}
                    className="text-xs text-paradise-ochre hover:underline font-mono uppercase tracking-wider"
                  >
                    ← Отправить заново
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>

      {/* Slide Footer */}
      <div className="text-[11px] font-mono text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-3 flex justify-between items-center relative z-10">
        <span>РАСЧЕТ ОКУПАЕМОСТИ ЗА 15 МИНУТ</span>
        <span>РАЗУМНАЯ ТЕХНОЛОГИЧНОСТЬ</span>
      </div>

    </div>
  );
}
