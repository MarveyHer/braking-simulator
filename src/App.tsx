import { useState } from 'react';
import CarBrake from './components/CarBrake';
import TrainBrake from './components/TrainBrake';
import { Car, TrainFront } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'car' | 'train'>('car');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col font-sans selection:bg-sky-500/30">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            Закон Паскаля в основе тормозных систем
          </h1>
          <nav className="flex gap-2 bg-slate-800/80 p-1 rounded-xl ring-1 ring-slate-700/50">
            <button
              onClick={() => setActiveTab('car')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'car' ? 'bg-slate-700 text-white shadow-sm ring-1 ring-slate-600/50' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              <Car className="w-4 h-4" />
              Автомобиль
            </button>
            <button
              onClick={() => setActiveTab('train')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'train' ? 'bg-slate-700 text-white shadow-sm ring-1 ring-slate-600/50' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              <TrainFront className="w-4 h-4" />
              Поезд
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 py-12 flex flex-col items-center">
        {activeTab === 'car' ? <CarBrake /> : <TrainBrake />}
      </main>
    </div>
  );
}
