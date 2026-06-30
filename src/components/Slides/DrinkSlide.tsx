import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DRINKS_DATA, UPSELLS_DATA } from '../../data';
import { CoffeeDrink, UpsellItem } from '../../types';
import { ShoppingCart, Check, TrendingUp, Sparkles, MessageSquare } from 'lucide-react';

export default function DrinkSlide() {
  const [selectedDrink, setSelectedDrink] = useState<CoffeeDrink>(DRINKS_DATA[0]);
  const [selectedUpsells, setSelectedUpsells] = useState<string[]>([]); // list of upsell IDs

  const toggleUpsell = (upsellId: string) => {
    setSelectedUpsells(prev => 
      prev.includes(upsellId) 
        ? prev.filter(id => id !== upsellId) 
        : [...prev, upsellId]
    );
  };

  // Calculate prices
  const basePrice = selectedDrink.price;
  const upsellsPrice = selectedUpsells.reduce((acc, id) => {
    const item = UPSELLS_DATA.find(u => u.id === id);
    return acc + (item ? item.price : 0);
  }, 0);
  const totalPrice = basePrice + upsellsPrice;

  // Calculate percentage increase
  const pctIncrease = Math.round((upsellsPrice / basePrice) * 100);

  const activeUpsellItems = UPSELLS_DATA.filter(u => selectedUpsells.includes(u.id));

  return (
    <div id="drink-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#141410] border border-paradise-ochre/15 shadow-2xl overflow-hidden relative">
      
      {/* Slide Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-paradise-milk/5 pb-4">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <MessageSquare className="w-3.5 h-3.5" />
            06 / ЭКРАН ЗАКАЗА И УВЕЛИЧЕНИЕ ЧЕКА
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-paradise-milk">
            Интеллектуальные допродажи на кассе
          </h2>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 my-6 items-stretch">
        
        {/* Left Column: Mockup of the Telegram WebApp Order Screen */}
        <div className="w-full lg:w-7/12 flex items-center justify-center">
          <div className="w-full max-w-[480px] bg-paradise-dark rounded-3xl border border-paradise-ochre/20 overflow-hidden shadow-2xl flex flex-col">
            
            {/* Mock Telegram Header */}
            <div className="bg-[#21211b] px-4 py-3 flex items-center justify-between border-b border-paradise-milk/5">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <span className="font-mono text-[11px] tracking-wider text-paradise-milk uppercase">Paradise Order Bot</span>
              </div>
              <span className="font-mono text-[10px] text-paradise-muted">web-app</span>
            </div>

            {/* Drink Selector Inside Mock */}
            <div className="flex border-b border-paradise-milk/5">
              {DRINKS_DATA.map((drink) => {
                const isCurrent = drink.id === selectedDrink.id;
                return (
                  <button
                    key={drink.id}
                    onClick={() => {
                      setSelectedDrink(drink);
                      setSelectedUpsells([]); // Reset upsells on drink change to let them play fresh
                    }}
                    className={`flex-1 py-3 text-center font-serif text-sm italic transition-all border-b-2 ${
                      isCurrent 
                        ? 'text-paradise-ochre border-paradise-ochre bg-paradise-ochre/5 font-medium' 
                        : 'text-paradise-muted border-transparent hover:text-paradise-milk'
                    }`}
                  >
                    {drink.id === 'filter' ? '☕️ Фильтр-кофе' : '🥛 Капучино'}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Content inside Mock App */}
            <div className="p-4 flex-1 space-y-4 max-h-[280px] overflow-y-auto">
              
              {/* Drink details */}
              <div className="flex gap-4 items-start">
                <img 
                  src={selectedDrink.image} 
                  alt={selectedDrink.name}
                  className="w-16 h-16 rounded-xl object-cover border border-paradise-ochre/10 shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 space-y-1">
                  <h4 className="font-serif text-base text-paradise-milk leading-snug">{selectedDrink.name}</h4>
                  <p className="font-sans text-[11px] text-paradise-muted font-light leading-relaxed line-clamp-2">
                    {selectedDrink.description}
                  </p>
                </div>
              </div>

              {/* Descriptors list */}
              <div className="flex flex-wrap gap-1 border-t border-b border-paradise-milk/5 py-2.5">
                {selectedDrink.descriptors.map((desc, idx) => (
                  <span key={idx} className="bg-[#1a1a14] text-[10px] text-paradise-beige px-2 py-0.5 rounded border border-paradise-ochre/10 font-mono">
                    ✦ {desc}
                  </span>
                ))}
              </div>

              {/* Upsells Recommendation Segment */}
              <div className="space-y-2">
                <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase block">
                  ИДЕАЛЬНАЯ ПАРА ДЛЯ ВАШЕГО ВЫБОРА:
                </span>
                
                <div className="grid grid-cols-1 gap-2">
                  {UPSELLS_DATA.map((item) => {
                    const isSelected = selectedUpsells.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        onClick={() => toggleUpsell(item.id)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                          isSelected 
                            ? 'bg-paradise-ochre/15 border-paradise-ochre/45 shadow-inner' 
                            : 'bg-paradise-dark border-paradise-milk/5 hover:border-paradise-ochre/20'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{item.icon}</span>
                          <div>
                            <p className="font-sans text-xs text-paradise-milk font-light leading-snug">{item.name}</p>
                            <p className="font-mono text-[10px] text-paradise-muted">+{item.price.toFixed(2)} BYN</p>
                          </div>
                        </div>

                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                          isSelected ? 'bg-paradise-ochre border-paradise-ochre text-paradise-dark' : 'border-paradise-muted'
                        }`}>
                          {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Simulated Checkout Button */}
            <div className="p-4 bg-[#1a1a14] border-t border-paradise-milk/5 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] text-paradise-muted uppercase tracking-wider">ИТОГО К ОПЛАТЕ</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-2xl text-paradise-milk font-light">{totalPrice.toFixed(2)} BYN</span>
                  {selectedUpsells.length > 0 && (
                    <span className="font-mono text-[10px] text-paradise-ochre line-through opacity-60">
                      {basePrice.toFixed(2)} BYN
                    </span>
                  )}
                </div>
              </div>

              <button className="flex-1 max-w-[180px] bg-paradise-ochre text-paradise-dark font-serif italic text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-paradise-ochre/10 active:scale-95 transition-transform">
                <ShoppingCart className="w-4 h-4" />
                <span>Заказать</span>
              </button>
            </div>

          </div>
        </div>

        {/* Right Column: Business analytics & Director Pitch */}
        <div className="w-full lg:w-5/12 flex flex-col justify-between p-2 lg:p-4 space-y-6">
          
          <div className="space-y-4">
            <div className="bg-paradise-ochre/5 border border-paradise-ochre/20 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-paradise-ochre/10 text-paradise-ochre rounded-lg">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-light text-paradise-milk">
                  Анализатор среднего чека
                </h3>
              </div>
              
              <div className="space-y-3 pt-2">
                <div className="flex justify-between text-xs text-paradise-muted">
                  <span>Базовая чашка кофе:</span>
                  <span className="font-mono text-paradise-milk">{basePrice.toFixed(2)} BYN</span>
                </div>
                <div className="flex justify-between text-xs text-paradise-muted">
                  <span>Дополнительные опции:</span>
                  <span className="font-mono text-paradise-milk">+{upsellsPrice.toFixed(2)} BYN</span>
                </div>
                <div className="border-t border-paradise-milk/5 pt-2.5 flex justify-between items-baseline">
                  <span className="font-serif text-sm italic text-paradise-beige">Симуляция чека:</span>
                  <span className="font-serif text-xl text-paradise-ochre">{totalPrice.toFixed(2)} BYN</span>
                </div>
              </div>

              {/* Dynamic Percentage increase Badge */}
              <div className="pt-3 border-t border-paradise-milk/5">
                <div className="flex items-center gap-2">
                  <span className="text-xl">📈</span>
                  <p className="font-sans text-xs text-paradise-milk font-light">
                    Увеличение чека: <span className="font-mono text-sm font-semibold text-paradise-ochre bg-paradise-ochre/10 px-2 py-0.5 rounded">+{pctIncrease}%</span>
                  </p>
                </div>
                <p className="font-sans text-[10px] text-paradise-muted mt-1 font-light leading-relaxed">
                  * Попробуйте покликать чек-боксы дополнительных продаж в макете телефона, чтобы пересчитать показатель в реальном времени.
                </p>
              </div>
            </div>

            {/* Note for director explicitly requested */}
            <div className="border-l-2 border-paradise-ochre pl-4 space-y-2">
              <p className="font-serif text-lg italic text-paradise-milk font-light leading-relaxed">
                «Интерфейс, который сам предлагает гостю идеальную пару к кофе, увеличивая ваш чек на 20%»
              </p>
              <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                Благодаря визуальным триггерам и нативным подсказкам на основе выбранного терруара, гости Paradise заказывают выпечку и альтернативное молоко на 20-35% чаще, чем по классическому бумажному меню на кассе.
              </p>
            </div>
          </div>

          <div className="bg-[#21211b] border border-paradise-milk/5 p-4 rounded-xl flex items-center gap-3">
            <Sparkles className="text-paradise-ochre w-4 h-4 flex-shrink-0" />
            <p className="font-mono text-[10px] uppercase tracking-wider text-paradise-beige">
              ПОЛНАЯ СИНХРОНИЗАЦИЯ С ЛЮБЫМИ СИСТЕМАМИ КАБИНЕТА (IIKO, POST, R-KEEPER)
            </p>
          </div>

        </div>

      </div>

      {/* Slide Footer */}
      <div className="text-[11px] font-mono text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-3 flex justify-between items-center relative z-10">
        <span>УМНЫЕ РЕКОМЕНДАЦИИ ПО СКА Score</span>
        <span>РАСТЕМ ВМЕСТЕ С КАЖДЫМ ЗАКАЗОМ</span>
      </div>

    </div>
  );
}
