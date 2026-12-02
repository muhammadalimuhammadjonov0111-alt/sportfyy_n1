import React, { useState } from 'react';
import { Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';
import { SPORTS_CLUBS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import SafeImage from '../components/SafeImage';

export default function ClubsPage() {
  const { updateUserStats } = useAuth();
  const [joinedIds, setJoinedIds] = useState([]);

  function handleJoin(club) {
    if (joinedIds.includes(club.id)) return;
    setJoinedIds((prev) => [...prev, club.id]);
    updateUserStats({ xpDelta: club.xpBonus, coinsDelta: 50 });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Sport Klublari va Sektsiyalar</h1>
        <p className="text-sm text-slate-500 mt-1">
          O‘zingizga mos sport to‘garagiga yoziling va qo‘shimcha XP to‘plang
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SPORTS_CLUBS.map((club) => {
          const isJoined = joinedIds.includes(club.id);
          return (
            <div
              key={club.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <SafeImage src={club.img} alt={club.name} className="w-full h-44 object-cover" />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${club.tagBg}`}>
                      {club.category}
                    </span>
                    <span className="text-xs font-bold text-emerald-600 inline-flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> +{club.xpBonus} XP
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">{club.name}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Murabbiy: {club.coach}</p>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {club.schedule}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> {club.location} • Joylar:{' '}
                      {club.spots}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => handleJoin(club)}
                  disabled={isJoined}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    isJoined
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  {isJoined ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> A’zo bo‘ldingiz
                    </>
                  ) : (
                    'Klubga qo‘shilish'
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
