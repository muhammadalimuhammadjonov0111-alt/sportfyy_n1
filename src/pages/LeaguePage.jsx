import React, { useState } from 'react';
import { Trophy, Users, Flame, Crown, Medal } from 'lucide-react';
import { INITIAL_LEAGUE, TOP_STUDENTS, FALLBACK_IMG } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import SafeImage from '../components/SafeImage';

export default function LeaguePage() {
  const { users, currentUser } = useAuth();
  const [groupFilter, setGroupFilter] = useState('all');

  const filteredClasses =
    groupFilter === 'all'
      ? INITIAL_LEAGUE
      : INITIAL_LEAGUE.filter((item) => item.group === groupFilter);

  const strongestClass = [...INITIAL_LEAGUE].sort((a, b) => b.xp - a.xp)[0];

  const mergedStudentsMap = new Map();
  for (const st of TOP_STUDENTS) {
    mergedStudentsMap.set(st.name.toLowerCase(), {
      id: st.id,
      name: st.name,
      className: st.className,
      sport: st.sport,
      xp: st.xp,
      badge: st.badge,
      img: st.img,
    });
  }
  for (const u of users) {
    if (u.role === 'admin') continue;
    const key = u.name.toLowerCase();
    const existing = mergedStudentsMap.get(key);
    if (existing) {
      mergedStudentsMap.set(key, {
        ...existing,
        xp: Math.max(existing.xp, u.xp || 0),
        className: u.className || existing.className,
        sport: u.sport || existing.sport,
        img: u.avatar || existing.img,
      });
    } else {
      mergedStudentsMap.set(key, {
        id: u.id,
        name: u.name,
        className: u.className || '9-"A"',
        sport: u.sport || 'Futbol',
        xp: u.xp || 100,
        badge: 'Yangi Ishtirokchi',
        img: u.avatar || FALLBACK_IMG,
      });
    }
  }

  const rankedStudents = Array.from(mergedStudentsMap.values()).sort((a, b) => b.xp - a.xp);
  const topStudent = rankedStudents[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Eng kuchli sinf va eng ko'p ball yig'gan o'quvchi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <SafeImage
            src={strongestClass.img}
            alt={strongestClass.badge}
            className="w-full h-44 object-cover"
          />
          <div className="p-5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                Eng kuchli sinf reytingi
              </span>
              <Crown className="w-5 h-5 text-amber-500" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
              {strongestClass.name} — {strongestClass.badge}
            </h2>
            <p className="text-slate-600 text-xs mt-1">
              Sardor: <strong>{strongestClass.captain}</strong> • G‘alabalar: <strong>{strongestClass.wins}</strong>
            </p>
            <p className="mt-3 text-xl font-black text-amber-600">
              {strongestClass.xp.toLocaleString()} XP
            </p>
          </div>
        </div>

        {topStudent && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <SafeImage
              src={topStudent.img}
              alt={topStudent.name}
              className="w-full h-44 object-cover object-top"
            />
            <div className="p-5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                  Eng ko‘p ball yig‘gan o‘quvchi
                </span>
                <Medal className="w-5 h-5 text-amber-500" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-2">{topStudent.name}</h2>
              <p className="text-slate-600 text-xs mt-1">
                Sinf: <strong>{topStudent.className}</strong> • Sport: <strong>{topStudent.sport}</strong> •{' '}
                <strong>{topStudent.badge}</strong>
              </p>
              <p className="mt-3 text-xl font-black text-amber-600">
                {topStudent.xp.toLocaleString()} XP
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Sinflar reytingi */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-amber-500" />
              Sinflar Sport Reytingi
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Maktab chempionati turnir jadvali va sinf yetakchilari
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[
              { key: 'all', label: 'Barcha sinflar' },
              { key: '9-11', label: '9–11 sinflar' },
              { key: '7-8', label: '7–8 sinflar' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setGroupFilter(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  groupFilter === tab.key
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredClasses.map((team, index) => (
            <div
              key={team.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="relative">
                <SafeImage
                  src={team.img}
                  alt={`${team.name} ${team.badge}`}
                  className="w-full h-44 object-cover"
                />
                <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                  #{index + 1} o‘rin
                </span>
                <span className="absolute top-3 right-3 bg-white/95 text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-lg">
                  {team.badge}
                </span>
              </div>

              <div className="p-4 space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900">{team.name}</h2>
                  <span className="text-xs font-bold text-amber-600 inline-flex items-center gap-1">
                    <Flame className="w-4 h-4" /> {team.xp.toLocaleString()} XP
                  </span>
                </div>
                <p>
                  Sardor: <strong className="text-slate-800">{team.captain}</strong>
                </p>
                <p>
                  Sinf lideri: <strong className="text-emerald-700">{team.topStudent.name}</strong> ({team.topStudent.xp} XP)
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> {team.students} o‘quvchi
                  </span>
                  <span className="font-semibold text-emerald-700">G‘alabalar: {team.wins}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Eng ko'p ball yig'gan o'quvchilar jadvali */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Eng ko‘p ball (XP) yig‘gan o‘quvchilar TOP reytingi
        </h2>
        <div className="divide-y divide-slate-100">
          {rankedStudents.slice(0, 8).map((st, idx) => {
            const isMe = currentUser && currentUser.name.toLowerCase() === st.name.toLowerCase();
            return (
              <div
                key={`${st.name}-${idx}`}
                className={`py-3 px-3 rounded-xl flex items-center justify-between gap-3 ${
                  isMe ? 'bg-emerald-50/80' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <SafeImage
                    src={st.img}
                    alt={st.name}
                    className="w-10 h-10 rounded-full object-cover object-top shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {st.name} {isMe && <span className="text-xs text-emerald-700">(Siz)</span>}
                    </p>
                    <p className="text-xs text-slate-500">
                      Sinf: {st.className} • {st.sport} • {st.badge}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-amber-600">{st.xp.toLocaleString()} XP</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
