import { useState } from 'react';
import { useSpinningWheel } from '../hooks/useSpinningWheel';
import { motion } from 'motion/react';

export default function CarBrake() {
  const [brakeForce, setBrakeForce] = useState(0);
  const [isExplanationsOpen, setIsExplanationsOpen] = useState(false);
  const [activeExplanationsTab, setActiveExplanationsTab] = useState<number | null>(null);
  const rotation = useSpinningWheel(brakeForce);

  // Pedal rotates counter-clockwise around pivot (160, 100)
  const pedalAngle = (brakeForce / 100) * -20; 
  
  // Calculate exact position of joint to keep pushrod perfectly attached
  const pivotX = 160;
  const pivotY = 100;
  const initJointX = 116;
  const initJointY = 198;
  
  const angleRad = (pedalAngle * Math.PI) / 180;
  const dx = initJointX - pivotX;
  const dy = initJointY - pivotY;
  
  const jointX = pivotX + dx * Math.cos(angleRad) - dy * Math.sin(angleRad);
  const jointY = pivotY + dx * Math.sin(angleRad) + dy * Math.cos(angleRad);
  
  const masterPistonDisplacement = jointX - initJointX;
  const slavePistonDisplacement = (brakeForce / 100) * 4; // 0 to 4px
  
  // Fluid color: transitions from light blue/yellow to red/orange
  const fluidOpacity = 0.2 + (brakeForce / 100) * 0.8;
  const fluidColor = `rgba(234, 179, 8, ${fluidOpacity})`; // yellow-500 equivalent with opacity, matching the reference image

  const explanations = [
    { title: "Педаль тормоза", text: "Рычаг, преобразующий и усиливающий нажатие ноги. За счет смещенной точки опоры начальное усилие водителя многократно возрастает перед тем, как передаться далее по системе." },
    { title: "Вакуумный усилитель", text: "Механизм, дополнительно увеличивающий силу нажатия на педаль в 3–4 раза. Использует разницу между атмосферным давлением и разрежением (вакуумом), создаваемым впускным коллектором работающего двигателя." },
    { title: "Главный тормозной цилиндр", text: "Основной узел гидравлической системы. Движущийся внутри него поршень вытесняет тормозную жидкость в рабочие контуры, создавая во всей закрытой системе одинаковое высокое давление." },
    { title: "Тормозная жидкость", text: "Несжимаемая рабочая среда, передающая усилие без потерь. Критически важна её высокая температура кипения: при закипании образуются пузырьки сжимаемого газа, давление падает, и педаль может «провалиться»." },
    { title: "Суппорт", text: "Исполнительный механизм на колесе. Под давлением рабочей жидкости его внутренние поршни выдвигаются с равным усилием, равномерно прижимая колодки к диску с обеих сторон." },
    { title: "Тормозные колодки", text: "Рабочие элементы, непосредственно контактирующие с вращающимся тормозным диском. За счет трения преобразуют кинетическую энергию движения в тепловую, замедляя автомобиль." },
    { title: "Поршни суппорта", text: "Поршни гидравлического цилиндра в суппорте. Получая давление от тормозной жидкости, они выдвигаются и передают механическое усилие на тормозные колодки." },
    { title: "Тормозной диск", text: "Металлический ротор, вращающийся вместе со ступицей. Зажатый колодками, он превращает кинетическую энергию движения в тепловую через трение. Часто имеет внутренние каналы для защиты от перегрева." }
  ];

  return (
    <div className="flex flex-col items-center gap-8 p-6 w-full max-w-5xl mx-auto">
      <div className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-2xl w-full max-w-4xl text-slate-300 leading-relaxed shadow-sm text-center">
        В автомобильных гидравлических системах рабочим телом выступает тормозная жидкость. Поскольку жидкости практически несжимаемы, усилие от главного цилиндра мгновенно передается к исполнительным механизмам на колесах. Это позволяет многократно увеличить силу нажатия водителя: легкое движение ноги преобразуется в колоссальное давление, зажимающее тормозные диски.
      </div>

      <div className="flex flex-col items-center w-full max-w-md gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <label htmlFor="brake-slider" className="text-lg font-medium text-slate-200">
          Давление на педаль тормоза: {brakeForce}%
        </label>
        <input
          id="brake-slider"
          type="range"
          min="0"
          max="100"
          value={brakeForce}
          onChange={(e) => setBrakeForce(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
        />
        <div className="flex justify-between w-full text-xs font-mono text-slate-500">
          <span>Отпущено (0%)</span>
          <span>Полный тормоз (100%)</span>
        </div>
      </div>

      <div className="w-full h-[400px] border border-slate-800 bg-slate-900/50 rounded-2xl relative overflow-hidden shadow-2xl flex items-center justify-center">
        <svg viewBox="0 0 800 400" className="w-full h-full max-w-4xl">
          {/* Defs for gradients & patterns */}
          <defs>
            <radialGradient id="rotorGlow" cx="50%" cy="50%" r="50%">
              <stop offset="80%" stopColor="transparent" />
              <stop offset="100%" stopColor="rgba(239, 68, 68, 0.4)" stopOpacity={brakeForce / 100} />
            </radialGradient>
            <pattern id="metal" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1.5" fill="rgba(255,255,255,0.1)" />
            </pattern>
          </defs>

          <g className="font-sans font-medium text-[11px] fill-slate-300 select-none">
            <text x="60" y="80">Педаль тормоза</text>
            <text x="180" y="80">Вакуумный усилитель</text>
            <text x="300" y="145">Главный тормозной цилиндр</text>
            <text x="350" y="240">Тормозная жидкость</text>
            <text x="490" y="210">Суппорт</text>
            <text x="410" y="340">Тормозные колодки</text>
            <text x="410" y="355">Поршни суппорта</text>
            <text x="660" y="50">Тормозной диск</text>
          </g>

          {/* BACKGROUND FLUID & LINES */}
          <g>
            {/* Master Cylinder chamber */}
            <rect x="250" y="180" width="80" height="40" rx="4" fill="none" stroke="#475569" strokeWidth="4" />
            
            {/* Hydraulic Line path */}
            <path d="M330 200 L430 200 L430 270 L460 270" fill="none" stroke="#475569" strokeWidth="12" />
            
            <path d="M250 182 L330 182" fill="none" stroke="#475569" strokeWidth="4" />
            <path d="M250 218 L330 218" fill="none" stroke="#475569" strokeWidth="4" />

            {/* Fluid fill layer */}
            <rect x={250 + masterPistonDisplacement} y="182" width={80 - masterPistonDisplacement} height="36" fill={fluidColor} className="transition-colors duration-300" />
            <path d="M320 200 L430 200 L430 270 L460 270" fill="none" stroke={fluidColor} strokeWidth="8" className="transition-colors duration-300" />
          </g>

          {/* FORCE TRANSFER ROD (PEDAL TO BOOSTER) */}
          <g>
             {/* Rubber boot stretching with the pedal */}
             <path d={`M 190 188 L 190 208 L ${jointX + 30} 205 L ${jointX + 30} 191 Z`} fill="#334155" />
             {/* Rod slider into booster. Rigid line moving horizontally */}
             <line x1={jointX} y1={jointY} x2={jointX + 85} y2={198} stroke="#94A3B8" strokeWidth="6" />
          </g>

          {/* VACUUM BOOSTER */}
          <g>
            <rect x="190" y="150" width="60" height="100" rx="10" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <rect x="200" y="150" width="40" height="100" fill="#475569" />
          </g>

          {/* MASTER PISTON & PUSHROD */}
          <g transform={`translate(${masterPistonDisplacement}, 0)`}>
            {/* Master Piston Face */}
            <rect x="250" y="182" width="10" height="36" fill="#94A3B8" />
            <rect x="250" y="182" width="4" height="36" fill="#CBD5E1" />
            {/* Booster to Master Cylinder Pushrod */}
            <rect x="220" y="196" width="30" height="8" fill="#64748B" />
          </g>

          {/* PEDAL */}
          <g>
            {/* Pivot Bracket */}
            <path d="M150 90 L170 90 L160 100 Z" fill="#334155" />
            <circle cx="160" cy="100" r="6" fill="#1E293B" />
            
            {/* Rotating Pedal */}
            <g transform={`rotate(${pedalAngle}, ${pivotX}, ${pivotY})`}>
              {/* Pedal Arm */}
              <path d="M156 100 Q 130 190 80 250 L 70 245 Q 120 180 164 100 Z" fill="#64748B" />
              {/* Joint placeholder on arm */}
              <circle cx={initJointX} cy={initJointY} r="6" fill="#334155" />
              {/* Foot Pad - correctly angled to face upwards/leftwards */}
              <rect x="58" y="222" width="16" height="44" rx="4" fill="#334155" stroke="#475569" strokeWidth="2" transform="rotate(20, 66, 244)" />
            </g>

            {/* Pin connecting rod to pedal (drawn over arm to hide gap) */}
            <circle cx={jointX} cy={jointY} r="5" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
          </g>

          {/* CALIPER SYSTEM OVER ROTOR EDGE */}
          {/* Edge-on Base Rotor */}
          <g>
            <rect x="540" y="200" width="24" height="140" fill="#CBD5E1" />
            <rect x="540" y="200" width="4" height="140" fill="#94A3B8" />
            <rect x="550" y="210" width="4" height="15" fill="#334155" />
            <rect x="550" y="250" width="4" height="15" fill="#334155" />
            <rect x="550" y="290" width="4" height="15" fill="#334155" />
            <rect x="550" y="325" width="4" height="15" fill="#334155" />
          </g>

          {/* Caliper Body (Cyan style from reference) */}
          <g>
            {/* Outer body */}
            <path d="M 460 230 L 644 230 L 644 300 L 614 300 L 614 250 L 490 250 L 490 300 L 460 300 Z" fill="#06B6D4" stroke="#0891B2" strokeWidth="2" />
            {/* Fluid passing over the top */}
            <path d="M 460 270 L 490 270 M 475 270 L 475 240 L 629 240 L 629 270 L 614 270" fill="none" stroke={fluidColor} strokeWidth="8" className="transition-colors duration-300" />
          </g>

          {/* PISTONS AND PADS */}
          {/* Left Piston & Pad */}
          <g transform={`translate(${slavePistonDisplacement}, 0)`}>
            {/* Left Slave Piston */}
            <rect x="490" y="260" width="20" height="20" fill="#94A3B8" />
            <rect x="490" y="260" width="4" height="20" fill="#CBD5E1" />
            {/* Piston to pad connector */}
            <rect x="510" y="260" width="10" height="20" fill="#64748B" />
            {/* Left Brake Pad */}
            <rect x="520" y="256" width="16" height="28" rx="2" fill="#475569" />
            <rect x="532" y="256" width="4" height="28" rx="1" fill="#DC2626" /> {/* Friction material */}
          </g>

          {/* Right Piston & Pad (Mirrored movement) */}
          <g transform={`translate(${-slavePistonDisplacement}, 0)`}>
            {/* Right Slave Piston */}
            <rect x="594" y="260" width="20" height="20" fill="#94A3B8" />
            <rect x="610" y="260" width="4" height="20" fill="#CBD5E1" />
            {/* Piston to pad connector */}
            <rect x="584" y="260" width="10" height="20" fill="#64748B" />
            {/* Right Brake Pad */}
            <rect x="568" y="256" width="16" height="28" rx="2" fill="#475569" />
            <rect x="568" y="256" width="4" height="28" rx="1" fill="#DC2626" /> {/* Friction material */}
          </g>

          {/* LARGE FACE-ON ROTOR TO SHOW SPINNING */}
          <g transform={`translate(700, 150)`}>
            {/* Rotor glow for heat */}
            <circle cx="0" cy="0" r="90" fill="url(#rotorGlow)" />
            <motion.g style={{ rotate: rotation }}>
              {/* Main Disc */}
              <circle cx="0" cy="0" r="80" fill="#94A3B8" stroke="#64748B" strokeWidth="4" />
              <circle cx="0" cy="0" r="80" fill="url(#metal)" />
              
              {/* Center Hub */}
              <circle cx="0" cy="0" r="30" fill="#475569" stroke="#334155" strokeWidth="2" />
              
              {/* Lug Nuts */}
              <circle cx="0" cy="-15" r="4" fill="#CBD5E1" />
              <circle cx="0" cy="15" r="4" fill="#CBD5E1" />
              <circle cx="-15" cy="0" r="4" fill="#CBD5E1" />
              <circle cx="15" cy="0" r="4" fill="#CBD5E1" />

              {/* Cooling Holes Pattern */}
              {[...Array(12)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 30})`}>
                  <circle cx="0" cy="-55" r="3" fill="#334155" />
                  <circle cx="0" cy="-65" r="3" fill="#334155" />
                </g>
              ))}
            </motion.g>

            {/* Caliper overlay on the face-on rotor */}
            <path d="M -85 -20 L -60 -20 Q -40 0 -60 20 L -85 20 Z" fill="#06B6D4" opacity="0.9" stroke="#0891B2" strokeWidth="2" />
          </g>
          
          {/* Connection line indicating edge-on is related to face-on */}
          <path d="M564 270 L630 270 L700 150" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="4 4" />

          {/* EFFECTS & PARTICLES */}
          {brakeForce > 0 && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: brakeForce / 100 }}
              className="pointer-events-none"
            >
              {/* Heat waves/sparks placeholder near pads */}
              <circle cx="540" cy="256" r="2" fill="#FEF08A" className="animate-ping" />
              <circle cx="540" cy="270" r="2" fill="#FCA5A5" className="animate-ping" style={{ animationDelay: '0.2s' }} />
              <circle cx="540" cy="284" r="2" fill="#F87171" className="animate-ping" style={{ animationDelay: '0.4s' }} />
              <circle cx="564" cy="260" r="2" fill="#FEF08A" className="animate-ping" style={{ animationDelay: '0.1s' }} />
              <circle cx="564" cy="275" r="2" fill="#FCA5A5" className="animate-ping" style={{ animationDelay: '0.3s' }} />
            </motion.g>
          )}

        </svg>
      </div>

      <div className="flex justify-center w-full max-w-4xl">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl w-full max-w-md text-center">
          <h3 className="text-sm font-semibold text-slate-400 mb-1">Гидравлическое давление</h3>
          <p className="text-2xl font-mono">{Math.round(brakeForce)} бар</p>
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
                  className={`text-left w-full px-4 py-3 rounded-xl transition-colors border ${activeExplanationsTab === idx ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-300' : 'bg-slate-800/50 border-slate-700/50 text-slate-400 hover:bg-slate-800 hover:text-slate-300'}`}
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
