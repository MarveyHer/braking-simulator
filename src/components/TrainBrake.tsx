import { useState } from 'react';
import { useSpinningWheel } from '../hooks/useSpinningWheel';
import { motion } from 'motion/react';

export default function TrainBrake() {
  // 0 = Release (No brakes), 100 = Full Application (Max brakes)
  const [brakeApp, setBrakeApp] = useState(0);
  const [isExplanationsOpen, setIsExplanationsOpen] = useState(false);
  const [activeExplanationsTab, setActiveExplanationsTab] = useState<number | null>(null);
  const rotation = useSpinningWheel(brakeApp);

  // Pressures mapping (simplified for educational visual)
  const pipePressure = 100 - brakeApp;
  const cylinderPressure = brakeApp;
  
  // Visual positions
  const pistonDisplacement = (brakeApp / 100) * 16; // 0 to 16px right

  // Colors based on pressure (Blue for neutral air, red for braking air)
  const pipeColor = pipePressure > 0 ? `rgba(14, 165, 233, ${0.2 + (pipePressure/100)*0.8})` : '#334155';
  const cylColor = cylinderPressure > 0 ? `rgba(239, 68, 68, ${0.2 + (cylinderPressure/100)*0.8})` : '#334155';
  const resColor = `rgba(14, 165, 233, 0.9)`; // Always full

  const explanations = [
    { title: "Кран машиниста", text: "Устройство управления в кабине локомотива. С его помощью машинист управляет давлением в тормозной магистрали: нагнетает воздух для отпуска тормозов или выпускает его в атмосферу для торможения." },
    { title: "Тормозная магистраль", text: "Сплошная труба вдоль всего поезда. Воздух в ней (около 5 бар) удерживает тормоза отпущенными. При торможении машинист выпускает воздух из магистрали через свой кран, поэтому давление в ней продолжает падать независимо от работы клапанов в вагонах." },
    { title: "Запасной резервуар", text: "Индивидуальный баллон со сжатым воздухом под каждым вагоном. Заряжается от магистрали во время движения и дает воздух цилиндрам локально, исключая задержку, которая возникла бы при передаче воздуха от локомотива." },
    { title: "Воздухораспределитель", text: "Главный управляющий узел (умный клапан). Он работает как весы, постоянно сравнивая давление в магистрали с давлением в резервуаре. Когда давление в трубе падает, равновесие нарушается. Клапан открывается и перепускает в тормозной цилиндр ровно порцию воздуха, пропорциональную тому, насколько упало давление в магистрали. То есть магистраль действительно работает как сигнал, диктующий силу торможения." },
    { title: "Тормозной цилиндр", text: "Пневматический привод, преобразующий давление воздуха в линейное движение штока. Через систему рычагов шток прижимает чугунную или композитную колодку к поверхности колеса пропорционально давлению." },
    { title: "Рычажная передача", text: "Механическая система тяг и рычагов, передающая усилие от тормозного цилиндра к тормозным колодкам, часто с дополнительным увеличением силы прижатия." },
    { title: "Тормозная колодка", text: "Располагается вплотную к колесу. При торможении плотно прижимается к поверхности качения колеса, создавая трение для остановки состава." },
    { title: "Колесо", text: "Стальное колесо локомотива или вагона. При взаимодействии с тормозной колодкой его вращение замедляется, что приводит к остановке поезда." }
  ];

  return (
    <div className="flex flex-col items-center gap-8 p-6 w-full max-w-5xl mx-auto">
      <div className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-2xl w-full max-w-4xl text-slate-300 leading-relaxed shadow-sm text-center">
        В железнодорожном транспорте вместо жидкости используется сжатый воздух. Масштабы состава требуют других решений: воздух упруг, а длина поезда огромна. Поэтому здесь система работает инвертированно: постоянное давление воздуха в магистрали удерживает колодки отжатыми, а торможение происходит при целенаправленном снижении давления. Это гарантирует автоматическую и безопасную остановку в случае обрыва части состава.
      </div>

      <div className="flex flex-col items-center w-full max-w-md gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <label htmlFor="train-slider" className="text-lg font-medium text-slate-200">
          Тормозное усилие (Управление): {brakeApp}%
        </label>
        <input
          id="train-slider"
          type="range"
          min="0"
          max="100"
          value={brakeApp}
          onChange={(e) => setBrakeApp(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
        />
        <div className="flex justify-between w-full text-xs font-mono text-slate-500">
          <span>Отпуск (Зарядка)</span>
          <span>Экстренное (Разрядка)</span>
        </div>
      </div>

      <div className="w-full h-[400px] border border-slate-800 bg-slate-900/50 rounded-2xl relative overflow-hidden shadow-2xl flex items-center justify-center">
        <svg viewBox="0 0 800 400" className="w-full h-full max-w-4xl">
          <defs>
            <pattern id="train-metal" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1.5" fill="rgba(255,255,255,0.05)" />
            </pattern>
            {/* Air flow arrows */}
            <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#0EA5E9" opacity="0.6" />
            </marker>
            <marker id="arrow-red" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#EF4444" opacity="0.6" />
            </marker>
          </defs>

          {/* Labels */}
          <g className="font-sans font-medium text-[11px] fill-slate-300 select-none">
            <text x="50" y="80">Тормозная магистраль (ТМ)</text>
            <text x="80" y="270">Запасной резервуар (ЗР)</text>
            <text x="270" y="270">Воздухораспределитель</text>
            <text x="430" y="270">Тормозной цилиндр (ТЦ)</text>
            <text x="630" y="45">Колесо поезда и рельс</text>
          </g>

          {/* ENGINEER BRAKE VALVE (Кран машиниста) venting to atmosphere */}
          <g transform="translate(15, 90)">
            <rect x="0" y="-15" width="20" height="15" fill="#334155" stroke="#475569" strokeWidth="2" />
            <text x="10" y="-22" textAnchor="middle" className="text-[10px] fill-slate-300 font-bold">Кран маш.</text>
            {brakeApp > 0 && (
              <motion.path 
                d="M 10 -15 L 10 -40" 
                stroke="#EF4444" 
                strokeWidth="2" 
                strokeDasharray="4 4"
                markerEnd="url(#arrow-red)"
                animate={{ strokeDashoffset: -20 }}
                transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
              />
            )}
            {brakeApp > 0 && (
              <text x="20" y="-35" className="text-[9px] fill-red-400">Сброс воздуха</text>
            )}
          </g>

          {/* MAIN BRAKE PIPE */}
          <g>
            <rect x="0" y="90" width="800" height="20" fill="#1E293B" />
            <rect x="0" y="92" width="800" height="16" fill={pipeColor} className="transition-colors duration-300" />
            
            {/* Branch pipe down to triple valve */}
            <rect x="330" y="110" width="20" height="90" fill="#1E293B" />
            <rect x="332" y="110" width="16" height="90" fill={pipeColor} className="transition-colors duration-300" />
          </g>

          {/* AUXILIARY RESERVOIR */}
          <g>
            <rect x="80" y="180" width="140" height="60" rx="30" fill="#1E293B" />
            <rect x="84" y="184" width="132" height="52" rx="26" fill={resColor} />
            {/* Pipe to Valve */}
            <rect x="220" y="200" width="80" height="20" fill="#1E293B" />
            <rect x="220" y="202" width="80" height="16" fill={resColor} />
          </g>

          {/* TRIPLE VALVE */}
          <g>
            <rect x="300" y="180" width="80" height="60" rx="4" fill="#334155" stroke="#475569" strokeWidth="2" />
            
            {/* Visual indicator of internal valve state */}
            {brakeApp === 0 ? (
              <g>
                <path d="M 340 180 L 340 210 L 300 210" fill="none" stroke={resColor} strokeWidth="8" strokeLinejoin="round" />
                <path d="M 380 210 L 360 210 L 360 240" fill="none" stroke="#475569" strokeWidth="6" strokeLinejoin="round" />
                <text x="340" y="255" textAnchor="middle" className="text-[10px] font-bold fill-sky-400">ЗАРЯДКА ЗР</text>
              </g>
            ) : (
              <g>
                <path d="M 300 210 L 380 210" fill="none" stroke={cylColor} strokeWidth="8" className="transition-colors duration-300" />
                <path d="M 340 180 L 340 195" fill="none" stroke={pipeColor} strokeWidth="8" className="transition-colors duration-300" />
                <path d="M 330 195 L 350 195" fill="none" stroke="#64748B" strokeWidth="4" />
                <text x="340" y="255" textAnchor="middle" className="text-[10px] font-bold fill-red-400">ТОРМОЖЕНИЕ</text>
              </g>
            )}
          </g>

          {/* BRAKE CYLINDER */}
          <g>
            {/* Pipe from valve to cylinder */}
            <rect x="380" y="200" width="50" height="20" fill="#1E293B" />
            <rect x="380" y="202" width="50" height="16" fill={cylColor} className="transition-colors duration-300" />
            
            {/* Cylinder barrel */}
            <rect x="430" y="180" width="100" height="60" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            {/* Internal Air volume */}
            <rect x="432" y="182" width={10 + pistonDisplacement} height="56" fill={cylColor} className="transition-colors duration-300" />
          </g>

          {/* TRAIN WHEEL & RAIL (Moved above RIGGING for correct z-index layering) */}
          <g>
            {/* Rail */}
            <rect x="400" y="280" width="400" height="15" fill="#64748B" />
            <rect x="400" y="295" width="400" height="10" fill="#334155" />
            
            <g transform={`translate(730, 160)`}>
              <motion.g style={{ rotate: rotation }}>
                {/* Flange (back part, slightly larger) */}
                <circle cx="0" cy="0" r="125" fill="#334155" />
                {/* Tread (rides on rail, radius 120 so left edge is x = 730-120 = 610) */}
                <circle cx="0" cy="0" r="120" fill="#64748B" />
                <circle cx="0" cy="0" r="120" fill="url(#train-metal)" />
                
                {/* Inner hub and spokes */}
                <circle cx="0" cy="0" r="100" fill="#1E293B" />
                {/* Spokes using loop */}
                {[...Array(8)].map((_, i) => (
                  <rect key={i} x="-10" y="-100" width="20" height="200" fill="#334155" transform={`rotate(${i * 45})`} />
                ))}
                
                {/* Axle cap */}
                <circle cx="0" cy="0" r="25" fill="#475569" stroke="#94A3B8" strokeWidth="2" />
                <circle cx="0" cy="0" r="10" fill="#CBD5E1" />
              </motion.g>
            </g>
          </g>

          {/* PISTON & BRAKE RIGGING (Drawn over the wheel) */}
          <g transform={`translate(${pistonDisplacement}, 0)`}>
            {/* Piston head */}
            <rect x="440" y="184" width="10" height="52" fill="#94A3B8" />
            {/* Piston rod */}
            <rect x="450" y="206" width="130" height="8" fill="#CBD5E1" />
            {/* Brake block/shoe hanger (pivot) */}
            <path d="M576 130 L584 130 L584 250 L576 250 Z" fill="#475569" />
            <circle cx="580" cy="130" r="4" fill="#CBD5E1" />
            {/* Pin connecting rod to block hanger */}
            <circle cx="580" cy="210" r="6" fill="#64748B" />
            
            {/* Brake Shoe (Friction block matching wheel curve approx) */}
            <path d="M 584 160 Q 600 200 584 240 L 590 235 Q 605 200 590 165 Z" fill="#991B1B" />
          </g>

          {/* DYNAMIC SPARK EFFECTS */}
          {brakeApp > 0 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: brakeApp / 100 }} className="pointer-events-none">
              {/* Sparks emitting from wheel contact point */}
              <circle cx={590 + pistonDisplacement} cy="235" r="2" fill="#FCA5A5" className="animate-ping" />
              <circle cx={590 + pistonDisplacement + 6} cy="245" r="2" fill="#FEF08A" className="animate-ping" style={{ animationDelay: '0.1s' }} />
              <circle cx={590 + pistonDisplacement + 3} cy="255" r="3" fill="#F87171" className="animate-ping" style={{ animationDelay: '0.3s' }} />
            </motion.g>
          )}

          {/* AIR FLOW ANIMATIONS (Optional details) */}
          <g>
            {/* Charging arrows (visible when brake is released) */}
            {brakeApp < 10 && (
              <motion.path 
                d="M 340 110 L 340 180" 
                stroke="#0EA5E9" 
                strokeWidth="2" 
                strokeDasharray="4 4"
                markerEnd="url(#arrow-blue)"
                animate={{ strokeDashoffset: -20 }}
                transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
              />
            )}
            {/* Braking arrows (visible when applying brakes) */}
            {brakeApp > 0 && (
              <motion.path 
                d="M 380 210 L 430 210" 
                stroke="#EF4444" 
                strokeWidth="2" 
                strokeDasharray="4 4"
                markerEnd="url(#arrow-red)"
                animate={{ strokeDashoffset: -20 }}
                transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
              />
            )}
          </g>

        </svg>
      </div>

      <div className="grid grid-cols-2 gap-6 w-full max-w-2xl">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-sky-900/20" style={{ width: `${pipePressure}%` }}></div>
          <h3 className="text-sm font-semibold text-slate-400 mb-1 relative z-10">Давление в ТМ</h3>
          <p className="text-2xl font-mono relative z-10">{(pipePressure * 0.05).toFixed(1)} бар</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden text-center">
           <div className="absolute inset-0 bg-red-900/20" style={{ width: `${cylinderPressure}%` }}></div>
          <h3 className="text-sm font-semibold text-slate-400 mb-1 relative z-10">Давление в ТЦ</h3>
          <p className="text-2xl font-mono relative z-10">{(cylinderPressure * 0.04).toFixed(1)} бар</p>
        </div>
      </div>

      {/* Accordion / Explanations Section */}
      <div className="w-full max-w-4xl">
        <button
          onClick={() => setIsExplanationsOpen(!isExplanationsOpen)}
          className="w-full flex items-center justify-between p-5 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-2xl transition-colors"
        >
          <span className="text-lg font-semibold text-slate-200">Пояснения</span>
          <svg className={`w-5 h-5 text-slate-400 transition-transform ${isExplanationsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isExplanationsOpen && (
          <div className="mt-4 flex flex-col md:flex-row gap-4 h-[320px]">
            {/* Left side: List of components */}
            <div className="w-full md:w-1/3 flex flex-col gap-2 overflow-y-auto pr-2 custom-scrollbar">
              {explanations.map((exp, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveExplanationsTab(idx)}
                  className={`text-left w-full px-4 py-3 rounded-xl transition-colors border ${activeExplanationsTab === idx ? 'bg-sky-600/20 border-sky-500/50 text-sky-300' : 'bg-slate-800/50 border-slate-700/50 text-slate-400 hover:bg-slate-800 hover:text-slate-300'}`}
                >
                  {exp.title}
                </button>
              ))}
            </div>

            {/* Right side: Explanation text */}
            <div className="w-full md:w-2/3 bg-slate-900 border border-slate-800 rounded-2xl p-6 relative">
              {activeExplanationsTab !== null ? (
                <motion.div
                  key={activeExplanationsTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col h-full"
                >
                  <h3 className="text-xl font-bold text-slate-200 mb-4">{explanations[activeExplanationsTab].title}</h3>
                  <p className="text-slate-400 leading-relaxed text-lg">
                    {explanations[activeExplanationsTab].text}
                  </p>
                </motion.div>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-500">
                  Выберите элемент слева, чтобы увидеть пояснение
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
