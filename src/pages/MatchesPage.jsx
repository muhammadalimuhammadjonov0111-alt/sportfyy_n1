import React, { useState } from 'react';
import { Swords, Radio } from 'lucide-react';
import { INITIAL_LIVE_MATCHES, INITIAL_VYZOVS } from '../data/mockData';
import SafeImage from '../components/SafeImage';

export default function MatchesPage() {
  const [vyzovs, setVyzovs] = useState(INITIAL_VYZOVS);
  const [fromTeam, setFromTeam] = useState('9-"A"');
  const [toTeam, setToTeam] = useState('10-"B"');
  const [sport, setSport] = useState('Mini-Futbol (5x5)');
  const [stake, setStake] = useState(300);

  function handleCreateVyzov(e) {
    e.preventDefault();
    if (!fromTeam.trim() || !toTeam.trim()) return;
    const newItem = {
      id: Date.now(),
      from: fromTeam.trim(),
      to: toTeam.trim(),
      sport,
      stake: Number(stake) || 100,
      date: 'Shanba • 15:00, Sport zali',
      status: 'Kutilmoqda',
      img: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=800&q=80',
    };
    setVyzovs((prev) => [newItem, ...prev]);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Radio className="w-6 h-6 text-rose-600" />
          Jonli O‘yinlar va Vyzovlar
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Sinflararo bahslar natijalari va yangi chaqiruvlar
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {INITIAL_LIVE_MATCHES.map((m) => (
          <div
            key={m.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
          >
            <SafeImage src={m.img} alt={m.sport} className="w-full h-44 object-cover" />
            <div className="p-5">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-rose-600">{m.timeStatus}</span>
                <span className="text-slate-500">{m.stage}</span>
              </div>
              <h2 className="font-bold text-slate-900 text-base mb-3">{m.sport}</h2>
              <div className="flex items-center justify-between bg-slate-50 px-4 py-3 rounded-xl font-bold">
                <span>{m.teamA}</span>
                <span className="text-lg text-emerald-700">
                  {m.scoreA} : {m.scoreB}
                </span>
                <span>{m.teamB}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleCreateVyzov}
          className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 h-fit"
        >
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <Swords className="w-5 h-5 text-indigo-600" /> Yangi vyzov tashlash
          </h2>
          <input
            type="text"
            value={fromTeam}
            onChange={(e) => setFromTeam(e.target.value)}
            placeholder='Qaysi sinfdan (masalan: 9-"A")'
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="text"
            value={toTeam}
            onChange={(e) => setToTeam(e.target.value)}
            placeholder='Qaysi sinfga (masalan: 10-"B")'
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="text"
            value={sport}
            onChange={(e) => setSport(e.target.value)}
            placeholder="Sport turi"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="number"
            value={stake}
            onChange={(e) => setStake(e.target.value)}
            placeholder="Tikilgan XP"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm cursor-pointer"
          >
            Vyzov yuborish
          </button>
        </form>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {vyzovs.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <SafeImage src={v.img} alt={v.sport} className="w-full h-36 object-cover" />
              <div className="p-4">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-indigo-600">{v.sport}</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                    {v.status}
                  </span>
                </div>
                <p className="font-bold text-slate-900">
                  {v.from} vs {v.to}
                </p>
                <p className="text-xs text-slate-500 mt-1">{v.date}</p>
                <p className="text-xs font-semibold text-amber-600 mt-2">Stavka: {v.stake} XP</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
