import React, { useState } from 'react';
import { Flame, CheckCircle2 } from 'lucide-react';
import { INITIAL_CHALLENGES } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import SafeImage from '../components/SafeImage';

export default function ChallengesPage() {
  const { updateUserStats } = useAuth();
  const [completedIds, setCompletedIds] = useState([]);

  function handleComplete(item) {
    if (completedIds.includes(item.id)) return;
    setCompletedIds((prev) => [...prev, item.id]);
    updateUserStats({ xpDelta: item.xp, coinsDelta: Math.round(item.xp / 2) });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Flame className="w-6 h-6 text-orange-500" />
          Sport Chellenjlar
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Vazifalarni bajaring va XP hamda tangalar yig‘ing
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INITIAL_CHALLENGES.map((item) => {
          const done = completedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <SafeImage src={item.img} alt={item.title} className="w-full h-44 object-cover" />
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-indigo-600">{item.category}</span>
                    <span className="text-slate-500">{item.deadline}</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
                  <p className="text-sm text-slate-600 mt-1.5">{item.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-sm font-bold text-amber-600">+{item.xp} XP</span>
                <button
                  type="button"
                  onClick={() => handleComplete(item)}
                  disabled={done}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    done
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {done ? 'Bajarildi' : 'Vazifani bajarish'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
