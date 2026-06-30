import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Sparkles, Plus, Minus, Check, ArrowRight, CornerDownRight } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  category: string;
}

interface UpsellSuggestion {
  id: string;
  name: string;
  price: number;
  description: string;
  icon: string;
}

export default function UpsellSlide() {
  // Initial items: Flat White and Yuzu Matcha tonic
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 'flatwhite', name: 'Флэт Уайт (Колумбия Катурра)', price: 6.50, qty: 1, category: 'Кофе' },
    { id: 'yuzumatcha', name: 'Юдзу-матча тоник', price: 8.50, qty: 1, category: 'Авторский' }
  ]);

  // Upsell offers
  const [upsellSuggestions, setUpsellSuggestions] = useState<UpsellSuggestion[]>([
    { id: 'oatmilk', name: 'Овсяное молоко Alpro', price: 1.50, description: 'Сливочный злаковый профиль', icon: '🥛' },
    { id: 'croissant', name: 'Французский миндальный круассан', price: 5.50, description: 'Выпекаем каждые 2 часа', icon: '🥐' }
  ]);

  const [notification, setNotification] = useState<string | null>(null);

  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const updateQty = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const handleAddUpsell = (suggestion: UpsellSuggestion) => {
    // Check if already in cart
    const exists = cartItems.find(item => item.id === suggestion.id);
    if (exists) {
      updateQty(suggestion.id, 1);
    } else {
      setCartItems(prev => [
        ...prev,
        { id: suggestion.id, name: suggestion.name, price: suggestion.price, qty: 1, category: 'Апселл' }
      ]);
    }

    // Filter out from suggestions to prevent clutter (or keep them)
    setUpsellSuggestions(prev => prev.filter(s => s.id !== suggestion.id));
    
    // Trigger notification
    setNotification(`Добавлено: ${suggestion.name}`);
    setTimeout(() => setNotification(null), 2500);
  };

  return (
    <div id="upsell-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#141410] border border-paradise-ochre/15 shadow-2xl overflow-hidden relative">
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-paradise-ochre/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* Slide Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-paradise-milk/5 pb-4 relative z-10">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-paradise-ochre" />
            07 / ЭКОСИСТЕМА ПРОДАЖ
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-paradise-milk">
            Единая корзина и Умный Апселл
          </h2>
        </div>
      </div>

      {/* Content split workspace */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-12 my-6 items-center relative z-10">
        
        {/* Left column: Business and interface explanation */}
        <div className="w-full lg:w-7/12 space-y-6">
          <div className="space-y-3">
            <span className="font-mono text-[9px] text-paradise-ochre border border-paradise-ochre/30 px-2.5 py-0.5 rounded tracking-widest uppercase inline-block">
              КОНВЕРСИЯ & СРЕДНИЙ ЧЕК
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-paradise-milk font-light italic leading-relaxed">
              Автоматический Cross-sell в каждой корзине
            </h3>
            <p className="font-sans text-xs sm:text-sm text-paradise-beige/85 font-light leading-relaxed">
              Обычный кассир часто забывает предложить альтернативное молоко или свежую выпечку в спешке часа пик. Наша интерактивная экосистема делает это со 100%-й стабильностью для каждого гостя.
            </p>
          </div>

          {/* Core business values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-paradise-dark/50 border border-paradise-milk/5 space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre uppercase font-bold tracking-wider">Рост среднего чека</span>
              <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                Умные рекомендации повышают средний чек на <strong className="text-paradise-milk font-medium">15-20%</strong> за счет ситуативных апселлов и топпингов.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-paradise-dark/50 border border-paradise-milk/5 space-y-1">
              <span className="font-mono text-[9px] text-paradise-ochre uppercase font-bold tracking-wider">Единый заказ</span>
              <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
                Гость может заказать фильтр-кофе из редкой Колумбии и ягодный авторский лимонад в один клик без разделения меню.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-paradise-ochre/5 border border-paradise-ochre/15 flex items-start gap-3">
            <span className="text-paradise-ochre text-base mt-0.5">📈</span>
            <div className="space-y-0.5">
              <p className="font-sans text-xs text-paradise-milk font-semibold">Бизнес-эффект для директора:</p>
              <p className="font-sans text-xs text-paradise-beige/95 font-light leading-relaxed">
                Система сама предлагает идеальные топпинги, альтернативное молоко или десерты к выбранным позициям на основе времени суток и предпочтений, превращая корзину в мощный маркетинговый инструмент.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Interactive phone mockup of the cart screen */}
        <div className="w-full lg:w-5/12 flex items-center justify-center">
          <div className="relative w-full max-w-[290px] aspect-[9/18] bg-black rounded-[42px] border-4 border-[#2b2b24] shadow-2xl p-3 flex flex-col overflow-hidden">
            
            {/* Top Speaker pill */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30 flex items-center justify-center">
              <div className="w-8 h-1 bg-[#2b2b24] rounded-full" />
            </div>

            {/* Inner display screen */}
            <div className="flex-1 bg-[#12120e] rounded-[32px] overflow-hidden relative z-10 pt-5 pb-3 px-3 flex flex-col justify-between">
              
              {/* Notification Overlay */}
              <AnimatePresence>
                {notification && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-14 left-3 right-3 bg-paradise-ochre text-paradise-dark text-[10px] font-mono font-bold py-1.5 px-3 rounded-lg shadow-lg z-20 flex items-center gap-1.5"
                  >
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>{notification}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Cart Header */}
              <div className="border-b border-paradise-milk/5 pb-2">
                <span className="font-mono text-[8px] text-paradise-ochre tracking-widest uppercase block">TELEGRAM WEB APP</span>
                <div className="flex justify-between items-center mt-0.5">
                  <h4 className="font-serif text-sm text-paradise-milk font-medium flex items-center gap-1.5">
                    <ShoppingCart className="w-3.5 h-3.5 text-paradise-ochre" />
                    Корзина
                  </h4>
                  <span className="font-mono text-[9px] text-paradise-muted bg-paradise-dark px-1.5 py-0.5 rounded border border-paradise-milk/5">
                    {cartItems.reduce((acc, i) => acc + i.qty, 0)} поз.
                  </span>
                </div>
              </div>

              {/* Scrollable Items List */}
              <div className="flex-1 overflow-y-auto py-3 space-y-2">
                
                {/* Items in cart */}
                {cartItems.map((item) => (
                  <div key={item.id} className="p-2 bg-[#1c1c16] rounded-xl border border-paradise-milk/5 flex justify-between items-center text-[11px] hover:border-paradise-ochre/10 transition-colors">
                    <div className="space-y-0.5 max-w-[65%]">
                      <span className="font-mono text-[7px] text-paradise-ochre/85 uppercase tracking-wider">{item.category}</span>
                      <p className="font-serif text-paradise-milk truncate leading-tight">{item.name}</p>
                      <p className="font-mono text-[9px] text-paradise-muted">{(item.price * item.qty).toFixed(2)} BYN</p>
                    </div>
                    <div className="flex items-center gap-2 bg-paradise-dark/50 px-1.5 py-1 rounded-lg border border-paradise-milk/5">
                      <button onClick={() => updateQty(item.id, -1)} className="p-0.5 bg-paradise-dark border border-paradise-milk/10 rounded-md text-paradise-muted hover:text-paradise-milk active:scale-90 transition-transform">
                        <Minus className="w-2.5 h-2.5" />
                      </button>
                      <span className="font-mono text-xs text-paradise-milk w-3 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="p-0.5 bg-paradise-dark border border-paradise-milk/10 rounded-md text-paradise-muted hover:text-paradise-milk active:scale-90 transition-transform">
                        <Plus className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Intelligent Upsell/Cross-sell Section */}
                {upsellSuggestions.length > 0 && (
                  <div className="pt-2 mt-2 border-t border-paradise-milk/5 space-y-2">
                    <div className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-paradise-ochre animate-pulse" />
                      <span className="font-mono text-[8px] text-paradise-ochre uppercase font-bold tracking-wider">УМНЫЕ РЕКОМЕНДАЦИИ</span>
                    </div>

                    <div className="space-y-1.5">
                      {upsellSuggestions.map((suggestion) => (
                        <div 
                          key={suggestion.id}
                          onClick={() => handleAddUpsell(suggestion)}
                          className="p-2 bg-paradise-ochre/5 hover:bg-paradise-ochre/10 border border-paradise-ochre/20 hover:border-paradise-ochre/45 rounded-xl flex justify-between items-center text-left cursor-pointer transition-all duration-300 group"
                        >
                          <div className="flex gap-2 items-center max-w-[70%]">
                            <span className="text-base">{suggestion.icon}</span>
                            <div className="space-y-0.5 leading-tight">
                              <p className="font-serif text-[10px] text-paradise-milk font-medium truncate group-hover:text-paradise-ochre transition-colors">{suggestion.name}</p>
                              <p className="font-sans text-[8px] text-paradise-muted truncate font-light">{suggestion.description}</p>
                            </div>
                          </div>
                          <span className="font-mono text-[9px] text-paradise-ochre font-bold shrink-0 bg-paradise-dark px-1.5 py-0.5 rounded border border-paradise-ochre/15">
                            +{suggestion.price.toFixed(2)} BYN
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Total and Checkout */}
              <div className="border-t border-paradise-milk/5 pt-2.5 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-paradise-muted font-light">Итого к оплате:</span>
                  <div className="text-right">
                    <span className="font-serif text-sm text-paradise-ochre font-bold">{cartTotal.toFixed(2)} BYN</span>
                  </div>
                </div>

                <button className="w-full bg-paradise-ochre hover:bg-paradise-beige text-paradise-dark py-2 rounded-xl font-serif italic text-[11px] font-bold shadow-lg transition-all active:scale-98 flex items-center justify-center gap-1">
                  <span>Перейти к оплате</span>
                  <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                </button>
              </div>

            </div>

            {/* Bottom device bar */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-paradise-milk/25 rounded-full z-30" />
          </div>
        </div>

      </div>

      {/* Slide Footer */}
      <div className="text-[11px] font-mono text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-3 flex justify-between items-center relative z-10">
        <span>АВТОМАТИЗАЦИЯ СДЕЛКИ PARADISE</span>
        <span>КОНВЕРСИЯ СЛУЖИТ ДЛЯ РОСТА ПРИБЫЛИ</span>
      </div>

    </div>
  );
}
