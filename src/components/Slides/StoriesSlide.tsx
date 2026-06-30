import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, CloudRain, Sun, Flame, Sparkles } from 'lucide-react';

export default function StoriesSlide() {
  const [weatherPreset, setWeatherPreset] = useState<'rain' | 'sun' | 'cold'>('rain');

  const weatherRecommendations = {
    rain: {
      temp: '+14°C, Дождливо',
      title: 'Дождливый вечер в городе',
      drink: 'Капучино на зерне Колумбия Антиокия',
      desc: 'Когда за окном стена дождя, шелковистая молочная пена капучино и плотные шоколадно-ореховые дескрипторы Колумбии создают идеальный согревающий купол уюта.'
    },
    sun: {
      temp: '+27°C, Солнечно',
      title: 'Жаркий летний полдень',
      drink: 'Эспрессо-Тоник или Ледяная Кения',
      desc: 'Яркая сочная смородина и искрящийся грейпфрут кенийского зерна раскрываются во льду как настоящий освежающий лимонад без грамма сахара.'
    },
    cold: {
      temp: '-2°C, Свежий мороз',
      title: 'Бодрящее морозное утро',
      drink: 'Горячий фильтр Кения Nyeri',
      desc: 'Высокогорный горячий фильтр разгоняет кровь ягодной кислотностью и раскрывается нотами жасмина, даря заряд энергии для длинных прогулок.'
    }
  };

  const activeRecommend = weatherRecommendations[weatherPreset];

  return (
    <div id="stories-slide" className="w-full h-full min-h-[550px] lg:h-[75vh] flex flex-col justify-between p-6 md:p-10 lg:p-12 rounded-2xl bg-[#141410] border border-paradise-ochre/15 shadow-2xl overflow-hidden relative">
      
      {/* Slide Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-paradise-milk/5 pb-4">
        <div>
          <div className="font-mono text-xs text-paradise-ochre tracking-widest uppercase flex items-center gap-2 mb-1">
            <BookOpen className="w-3.5 h-3.5" />
            08 / КОФЕЙНЫЙ МЕДИА-ЖУРНАЛ
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-paradise-milk">
            Медиа в кармане: Экспертный глянец бренда
          </h2>
        </div>
      </div>

      {/* Kinfolk-Style Editorial Grid */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-12 my-6">
        
        {/* Left Column: Barista Article, Beautiful Typography */}
        <div className="w-full lg:w-7/12 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[9px] text-paradise-ochre border border-paradise-ochre/30 px-2 py-0.5 rounded tracking-widest uppercase">ЭСКИЗ СТАТЬИ</span>
              <span className="font-mono text-[10px] text-paradise-muted">АВТОР: ШЕФ-БАРИСТА PARADISE</span>
            </div>

            <h3 className="font-serif text-3xl font-light text-paradise-milk leading-tight tracking-tight">
              Искусство замедления в мире быстрого кофе
            </h3>
            
            {/* Split Magazine Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-paradise-beige/85 leading-relaxed font-light">
              <div className="space-y-3">
                <p>
                  <span className="font-serif text-4xl text-paradise-ochre float-left mr-2.5 mt-1 font-bold leading-[0.85]">К</span>
                  огда мы заходим в кофейню посреди рабочего дня, мы покупаем не просто кофеин. Мы ищем короткую паузу — возможность сойти с карусели бесконечных чатов и задач, вдохнуть пар свежей чашки и почувствовать вкус жизни. 
                </p>
                <p>
                  Именно поэтому бумажные меню уходят в прошлое. Они заставляют гостя делать механический выбор, глядя на сухие строчки цифр. Цифровой атлас меняет эти правила игры.
                </p>
              </div>

              <div className="space-y-3">
                <p className="border-l border-paradise-ochre/30 pl-4 font-serif italic text-paradise-ochre/90">
                  «Бренд, который остается в кармане. Гость читает о кофе дома, получает рекомендации под погоду и возвращается к вам снова»
                </p>
                <p>
                  Атлас становится личным журналом гостя. Дома в субботу утром он открывает Telegram, чтобы почитать, как фермер Альфонсо Хиральдо сушит анаэробную Колумбию на бамбуковых циновках, и понимает: он хочет выпить именно эту историю сегодня.
                </p>
              </div>
            </div>
          </div>

          <p className="font-mono text-[10px] text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-4">
            ЭСТЕТИКА И ЭРУДИЦИЯ ВМЕСТО НАВЯЗЧИВОЙ РЕКЛАМЫ
          </p>
        </div>

        {/* Right Column: Weather Recommendation Widget */}
        <div className="w-full lg:w-5/12 flex flex-col justify-between bg-paradise-dark rounded-2xl border border-paradise-ochre/15 p-5 md:p-6">
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-mono text-[9px] text-paradise-ochre tracking-widest uppercase">УМНЫЕ РЕКОМЕНДАЦИИ ПО ПОГОДЕ</span>
              <div className="flex bg-[#21211b] p-0.5 rounded-lg border border-paradise-milk/5">
                <button 
                  onClick={() => setWeatherPreset('rain')}
                  className={`p-1.5 rounded-md ${weatherPreset === 'rain' ? 'bg-paradise-ochre text-paradise-dark' : 'text-paradise-muted'}`}
                  title="Дождь"
                >
                  <CloudRain className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => setWeatherPreset('sun')}
                  className={`p-1.5 rounded-md ${weatherPreset === 'sun' ? 'bg-paradise-ochre text-paradise-dark' : 'text-paradise-muted'}`}
                  title="Солнце"
                >
                  <Sun className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => setWeatherPreset('cold')}
                  className={`p-1.5 rounded-md ${weatherPreset === 'cold' ? 'bg-paradise-ochre text-paradise-dark' : 'text-paradise-muted'}`}
                  title="Мороз"
                >
                  <Flame className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Simulated Telegram Notification */}
            <div className="bg-[#21211b] rounded-xl p-4 border border-paradise-ochre/10 space-y-3 shadow-inner">
              <div className="flex items-center justify-between border-b border-paradise-milk/5 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm">🔔</span>
                  <span className="font-sans text-[11px] font-semibold text-paradise-milk">Умная пуш-рекомендация</span>
                </div>
                <span className="font-mono text-[10px] text-paradise-ochre">{activeRecommend.temp}</span>
              </div>

              <div className="space-y-1">
                <h4 className="font-serif text-sm italic text-paradise-ochre">{activeRecommend.title}</h4>
                <p className="font-sans text-xs text-paradise-milk font-medium">{activeRecommend.drink}</p>
                <p className="font-sans text-xs text-paradise-beige/85 font-light leading-relaxed pt-1">
                  {activeRecommend.desc}
                </p>
              </div>
            </div>

            <p className="font-sans text-xs text-paradise-muted font-light leading-relaxed">
              Атлас синхронизируется с API погоды и автоматически генерирует уютные советы под настроение дня, возвращая гостей в кофейню в периоды сезонного спада.
            </p>
          </div>

          <div className="bg-paradise-ochre/5 border border-paradise-ochre/10 rounded-lg p-3.5 mt-4 flex items-center gap-2">
            <Sparkles className="text-paradise-ochre w-3.5 h-3.5 flex-shrink-0" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-paradise-beige">
              ПОЛНАЯ УДЕРЖИВАЕМОСТЬ ГОСТЯ И ВЫРАВНИВАНИЕ ТРАФИКА
            </span>
          </div>

        </div>

      </div>

      {/* Slide Footer */}
      <div className="text-[11px] font-mono text-paradise-muted tracking-wide uppercase border-t border-paradise-milk/5 pt-3 flex justify-between items-center relative z-10">
        <span>РАСПРЕДЕЛЕННАЯ КОНТЕНТ-СИСТЕМА</span>
        <span>ПРИРОСТ ПОВТОРНЫХ ПОКУПОК ДО 25%</span>
      </div>

    </div>
  );
}
