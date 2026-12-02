import React, { useState, useEffect } from 'react';
import { Gamepad2, Zap, Target } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SafeImage from '../components/SafeImage';

export default function GamesPage() {
  const { updateUserStats } = useAuth();

  const [reflexScore, setReflexScore] = useState(0);
  const [reflexTime, setReflexTime] = useState(15);
  const [reflexActive, setReflexActive] = useState(false);
  const [targetLane, setTargetLane] = useState(0);
  const [reflexResult, setReflexResult] = useState('');

  useEffect(() => {
    if (!reflexActive) return;
    if (reflexTime <= 0) {
      setReflexActive(false);
      const earnedXp = reflexScore * 15;
      if (earnedXp > 0) {
        updateUserStats({ xpDelta: earnedXp, coinsDelta: reflexScore * 5 });
        setReflexResult(`Vaqt tugadi! ${reflexScore} ta aniq zarba -> +${earnedXp} XP yutdingiz!`);
      } else {
        setReflexResult('Vaqt tugadi! Yana bir bor sinab ko‘ring.');
      }
      return;
    }

    const timer = setTimeout(() => {
      setReflexTime((t) => t - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [reflexActive, reflexTime, reflexScore, updateUserStats]);

  function startReflexGame() {
    setReflexScore(0);
    setReflexTime(15);
    setReflexResult('');
    setTargetLane(Math.floor(Math.random() * 4));
    setReflexActive(true);
  }

  function hitLane(laneIdx) {
    if (!reflexActive) return;
    if (laneIdx === targetLane) {
      setReflexScore((s) => s + 1);
      let next = Math.floor(Math.random() * 4);
      if (next === laneIdx) next = (laneIdx + 1) % 4;
      setTargetLane(next);
    }
  }

  const questions = [
    {
      q: 'Basketbol 3x3 o‘yinida maydon tashqarisidan aniq zarba necha ochko beradi?',
      options: ['1 ochko', '2 ochko', '3 ochko'],
      answer: 1,
    },
    {
      q: 'Futbolda penalti nuqtasi darvozadan qancha masofada joylashgan?',
      options: ['11 metr', '7 metr', '16 metr'],
      answer: 0,
    },
    {
      q: 'Voleybolda bir setda g‘alaba qozonish uchun odatda necha ochko kerak?',
      options: ['15 ochko', '21 ochko', '25 ochko'],
      answer: 2,
    },
  ];

  const [qIndex, setQIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizMessage, setQuizMessage] = useState('');

  function handleAnswer(optIdx) {
    const currentQ = questions[qIndex];
    if (optIdx === currentQ.answer) {
      setQuizScore((s) => s + 1);
      updateUserStats({ xpDelta: 50, coinsDelta: 20 });
      setQuizMessage('To‘g‘ri javob! +50 XP va +20 tanga qo‘shildi.');
    } else {
      setQuizMessage(`Noto‘g‘ri! To‘g‘ri javob: "${currentQ.options[currentQ.answer]}".`);
    }
    setQIndex((prev) => (prev + 1) % questions.length);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Gamepad2 className="w-6 h-6 text-indigo-600" />
          Online Sport O‘yinlari
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Reaksiya tezligini sinang, sport viktorinasida qatnashing va XP to‘plang
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm space-y-4">
          <SafeImage
            src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80"
            alt="Refleks o'yini"
            className="w-full h-40 object-cover"
          />
          <div className="px-6 pb-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-rose-600" /> Refleks Nishon O‘yini (15s)
              </h2>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-rose-700">
                Vaqt: {reflexTime}s
              </span>
            </div>

            <p className="text-xs text-slate-600">
              15 soniya ichida yashil nishon chiqqan tugmani iloji boricha ko‘proq bosing!
            </p>

            <div className="flex items-center justify-between bg-slate-50 px-4 py-2.5 rounded-xl text-sm font-bold">
              <span>Aniq zarbalar: {reflexScore}</span>
              <button
                type="button"
                onClick={startReflexGame}
                className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                {reflexActive ? 'Qayta boshlash' : 'O‘yinni boshlash'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[0, 1, 2, 3].map((lane) => {
                const isTarget = reflexActive && lane === targetLane;
                return (
                  <button
                    key={lane}
                    type="button"
                    onClick={() => hitLane(lane)}
                    className={`h-24 rounded-2xl font-extrabold text-sm transition cursor-pointer ${
                      isTarget
                        ? 'bg-emerald-500 text-white shadow-md scale-[1.02]'
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {isTarget ? 'BOSING!' : `Zona ${lane + 1}`}
                  </button>
                );
              })}
            </div>

            {reflexResult && (
              <p className="text-sm font-semibold text-emerald-700 bg-emerald-50 p-3 rounded-xl">
                {reflexResult}
              </p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm space-y-4">
          <SafeImage
            src="https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80"
            alt="Sport viktorinasi"
            className="w-full h-40 object-cover"
          />
          <div className="px-6 pb-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" /> Sport Qoidalari Viktorinasi
              </h2>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-700">
                To‘g‘ri javoblar: {quizScore}
              </span>
            </div>

            <p className="text-sm font-bold text-slate-800">
              Savol #{qIndex + 1}: {questions[qIndex].q}
            </p>

            <div className="space-y-2.5">
              {questions[qIndex].options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswer(idx)}
                  className="w-full text-left px-4 py-3 rounded-xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 text-sm font-medium text-slate-800 transition cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>

            {quizMessage && (
              <p className="text-xs font-semibold text-slate-700 bg-slate-100 p-3 rounded-xl">
                {quizMessage}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
