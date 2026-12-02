import React from 'react';
import { Award, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { STUDENT_BADGES } from '../data/mockData';
import SafeImage from '../components/SafeImage';

export default function ProfilePage() {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
        <SafeImage
          src={currentUser.avatar}
          alt={currentUser.name}
          className="w-24 h-24 rounded-2xl object-cover object-top"
        />
        <div className="text-center sm:text-left space-y-1">
          <h1 className="text-2xl font-bold text-slate-900">{currentUser.name}</h1>
          <p className="text-sm text-slate-500">
            Login: <strong>@{currentUser.username}</strong> • Sinf: <strong>{currentUser.className}</strong> • Sport:{' '}
            <strong>{currentUser.sport}</strong>
          </p>
          <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-2 text-xs font-bold">
            <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-700">
              {currentUser.xp} XP
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700">
              {currentUser.coins} tanga
            </span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-600" /> Yutuqlar va Nishonlar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STUDENT_BADGES.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl border p-4 flex items-center gap-3.5 ${
                badge.unlocked
                  ? 'bg-white border-slate-200'
                  : 'bg-slate-100/70 border-slate-200 opacity-75'
              }`}
            >
              <SafeImage
                src={badge.img}
                alt={badge.title}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div>
                <p className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                  {badge.title}
                  {!badge.unlocked && <Lock className="w-3.5 h-3.5 text-slate-400" />}
                </p>
                <p className="text-xs text-slate-500 mt-1">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
