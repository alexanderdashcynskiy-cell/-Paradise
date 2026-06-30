import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Award, CheckCircle2, ChevronRight, Sparkles, MessageSquare, Heart, Send } from 'lucide-react';

export default function FinalSlide() {
  const [formData, setFormData] = useState({ name: '', phone: '', company: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const BRAND_VALUES = [
    {
      title: 'Истории',
      description: 'Рассказываем подлинную историю происхождения каждого лота.',
      icon: BookOpen
    },
    {
      title: 'Качество',
      description: 'Отбираем лучшее зерно и бережно обжариваем.',
      icon: Award
    },
    {
      title: 'Прозрачность',
      description: 'Открыто рассказываем о происхождении и процессах.',
      icon: Heart
    },
    {
      title: 'Вдохновение',
      description: 'Создаем новые вкусы и впечатления.',
      icon: Sparkles
    }
  ];

  return (
    <div id="final-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#141410] border border-paradise-ochre/15 shadow-2xl overflow-hidden relative">
      
      {/* Background radial accent */}
      <div className="absolute inset-0 bg-radial-gradient from-paradise-ochre/[0.03] via-transparent to-transparent pointer-events-none" />

      {/* Slide Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-paradise-milk/5 relative z-10">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-paradise-ochre" />
            06. ЦЕННОСТИ PARADISE В КАРМАНЕ ГОСТЯ
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-paradise-milk">
            Связь с брендом в одно касание
          </h2>
        </div>
      </div>

      {/* Split brand values & contact form */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-12 my-6 items-center relative z-10">
        
        {/* Left Side: Brand Values & Ecosystem Pitch */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="space-y-2">
            <h3 className="font-serif text-xl sm:text-2xl text-paradise-ochre font-light italic leading-relaxed">
              Экосистема Paradise (Всегда с вами)
            </h3>
            <p className="font-sans text-xs sm:text-sm text-paradise-beige/85 font-light leading-relaxed">
              Direct-канал коммуникации. Пуш-уведомления о событиях, эксклюзивные релизы редкого зерна, приглашения на каппинги и персональные спецпредложения для постоянных гостей.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {BRAND_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="p-4 rounded-xl bg-paradise-dark/50 border border-paradise-milk/5 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded bg-paradise-ochre/10 text-paradise-ochre">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-serif text-sm text-paradise-milk font-semibold">{val.title}</h4>
                  </div>
                  <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Interactive Business Pilot Form */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-full max-w-[400px] bg-paradise-dark rounded-2xl border border-paradise-ochre/15 p-6 shadow-2xl relative">
            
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
                  <div className="text-center pb-1">
                    <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase font-bold">ОБСУДИТЬ ПРОЕКТ С НАМИ</span>
                    <h3 className="font-serif text-base text-paradise-milk mt-1 font-light">Запросить запуск пилота</h3>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-paradise-muted uppercase tracking-wider block">Имя представителя</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                      placeholder="Иван Иванов" 
                      className="w-full bg-[#1c1c16] border border-paradise-ochre/15 rounded-xl px-4 py-2 font-sans text-xs sm:text-sm text-paradise-milk placeholder:text-paradise-muted/40 focus:border-paradise-ochre focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-paradise-muted uppercase tracking-wider block">Телефон / Telegram</label>
                    <input 
                      type="text" 
                      required
                      value={formData.phone}
                      onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                      placeholder="@username или +375..." 
                      className="w-full bg-[#1c1c16] border border-paradise-ochre/15 rounded-xl px-4 py-2 font-sans text-xs sm:text-sm text-paradise-milk placeholder:text-paradise-muted/40 focus:border-paradise-ochre focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-paradise-muted uppercase tracking-wider block">Название кофейни / сети</label>
                    <input 
                      type="text" 
                      value={formData.company}
                      onChange={e => setFormData(p => ({ ...p, company: e.target.value }))}
                      placeholder="Сеть кофейни Paradise" 
                      className="w-full bg-[#1c1c16] border border-paradise-ochre/15 rounded-xl px-4 py-2 font-sans text-xs sm:text-sm text-paradise-milk placeholder:text-paradise-muted/40 focus:border-paradise-ochre focus:outline-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-paradise-ochre text-paradise-dark hover:bg-paradise-beige font-serif italic text-xs sm:text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 font-semibold shadow-lg transition-all active:scale-98 mt-4 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                  >
                    {isLoading ? (
                      <span>Отправка запроса...</span>
                    ) : (
                      <>
                        <span>Обсудить пилотный запуск</span>
                        <ChevronRight className="w-4 h-4 stroke-[3]" />
                      </>
                    )}
                  </button>

                  <p className="text-[9px] text-paradise-muted text-center font-light leading-relaxed">
                    * Оставляя заявку, вы соглашаетесь на обработку контактов для презентации бизнес-модели.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4 space-y-4"
                >
                  <div className="w-12 h-12 bg-paradise-ochre/10 rounded-full border border-paradise-ochre/30 flex items-center justify-center mx-auto text-paradise-ochre">
                    <CheckCircle2 className="w-6 h-6 stroke-[2]" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-lg text-paradise-milk">Заявка успешно принята!</h3>
                    <p className="font-sans text-xs text-paradise-beige leading-relaxed font-light">
                      Спасибо, <strong className="text-paradise-ochre font-medium">{formData.name}</strong>. Мы уже готовим персональный демо-кабинет для <span className="text-paradise-milk underline decoration-paradise-ochre/20">{formData.company || 'вашей кофейни'}</span>.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#21211b] border border-paradise-ochre/15 text-left text-[11px] text-paradise-muted space-y-1.5">
                    <p className="font-mono text-[9px] text-paradise-ochre uppercase tracking-wider font-semibold">НАШИ ДАЛЬНЕЙШИЕ ДЕЙСТВИЯ:</p>
                    <p>1. Свяжемся с вами в течение 15 минут.</p>
                    <p>2. Проведем демонстрацию работы админ-панели.</p>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', phone: '', company: '' });
                    }}
                    className="text-xs text-paradise-ochre hover:underline font-mono uppercase tracking-wider block mx-auto pt-1"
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
        <span>РАЗУМНАЯ ТЕХНОЛОГИЧНОСТЬ PARADISE</span>
        <span>РАСТЕМ ВМЕСТЕ С ЛЮДЬМИ</span>
      </div>

    </div>
  );
}
