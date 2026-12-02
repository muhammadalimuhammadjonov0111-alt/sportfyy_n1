import React, { useState, useEffect } from 'react';
import { Timer, Play, Pause, RotateCcw, SkipForward, CheckCircle2, Flame } from 'lucide-react';
import { ONLINE_WORKOUT_ROUTINES } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import SafeImage from '../components/SafeImage';

export default function WorkoutPage() {
  const { updateUserStats } = useAuth();
  const [selectedRoutineId, setSelectedRoutineId] = useState(ONLINE_WORKOUT_ROUTINES[0].id);
  const routine =
    ONLINE_WORKOUT_ROUTINES.find((r) => r.id === selectedRoutineId) || ONLINE_WORKOUT_ROUTINES[0];

  const [stepIndex, setStepIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(routine.steps[0].seconds);
  const [isRunning, setIsRunning] = useState(false);
  const [completedRoutines, setCompletedRoutines] = useState([]);
  const [rewardMsg, setRewardMsg] = useState('');

  const currentStep = routine.steps[stepIndex] || routine.steps[0];

  function selectRoutine(id) {
    const found = ONLINE_WORKOUT_ROUTINES.find((r) => r.id === id) || ONLINE_WORKOUT_ROUTINES[0];
    setSelectedRoutineId(found.id);
    setStepIndex(0);
    setSecondsLeft(found.steps[0].seconds);
    setIsRunning(false);
    setRewardMsg('');
  }

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        if (stepIndex + 1 < routine.steps.length) {
          const nextIdx = stepIndex + 1;
          setStepIndex(nextIdx);
          return routine.steps[nextIdx].seconds;
        } else {
          setIsRunning(false);
          if (!completedRoutines.includes(routine.id)) {
            setCompletedRoutines((donePrev) => [...donePrev, routine.id]);
            updateUserStats({
              xpDelta: routine.xpReward,
              coinsDelta: Math.round(routine.xpReward / 2),
            });
            setRewardMsg(
              `Tabriklaymiz! "${routine.title}" mashqini to‘liq bajardingiz: +${routine.xpReward} XP va +${Math.round(
                routine.xpReward / 2
              )} tanga!`
            );
          }
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, stepIndex, routine, completedRoutines, updateUserStats]);

  function handleNextStep() {
    if (stepIndex + 1 < routine.steps.length) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      setSecondsLeft(routine.steps[nextIdx].seconds);
    } else {
      setIsRunning(false);
      setSecondsLeft(0);
    }
  }

  function handleReset() {
    setIsRunning(false);
    setStepIndex(0);
    setSecondsLeft(routine.steps[0].seconds);
    setRewardMsg('');
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Timer className="w-6 h-6 text-emerald-600" />
          Online Mashq (Sekund Taymerli Dastur)
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Ekranda qaysi mashq chiqsa va necha sekund berilsa, o‘shani bajarasiz — vaqt tugashi bilan keyingi mashqga o‘tadi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ONLINE_WORKOUT_ROUTINES.map((item) => {
          const active = item.id === routine.id;
          const isDone = completedRoutines.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectRoutine(item.id)}
              className={`text-left rounded-2xl border overflow-hidden transition cursor-pointer ${
                active
                  ? 'bg-emerald-50 border-emerald-500 shadow-sm'
                  : 'bg-white border-slate-200 hover:bg-slate-50'
              }`}
            >
              <SafeImage src={item.img} alt={item.title} className="w-full h-32 object-cover" />
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">{item.title}</span>
                  <span className="text-xs font-bold text-amber-600">+{item.xpReward} XP</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">{item.description}</p>
                <p className="text-[11px] text-slate-500 mt-2">
                  {item.steps.length} ta mashq {isDone ? '• Bajarilgan' : ''}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {rewardMsg && (
        <div className="p-4 rounded-2xl bg-emerald-600 text-white font-semibold text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{rewardMsg}</span>
        </div>
      )}

      <div className="bg-slate-900 text-white rounded-3xl overflow-hidden shadow-lg">
        <SafeImage
          src={currentStep.img}
          alt={currentStep.exercise}
          className="w-full h-52 object-cover opacity-80"
        />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-4">
            <span>
              Bosqich: <strong>{stepIndex + 1} / {routine.steps.length}</strong>
            </span>
            <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
              <Flame className="w-4 h-4" /> Mukofot: +{routine.xpReward} XP
            </span>
          </div>

          <div className="text-center py-2 space-y-3">
            <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
              Hozir bajariladigan mashq
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold">{currentStep.exercise}</h2>
            <p className="text-sm text-slate-300 max-w-2xl mx-auto">{currentStep.instruction}</p>

            <div className="pt-4">
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-emerald-400 bg-slate-800 text-4xl font-black text-emerald-300">
                {secondsLeft}s
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsRunning((r) => !r)}
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isRunning ? 'To‘xtatish (Pauza)' : 'Mashqni boshlash'}
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <SkipForward className="w-4 h-4" /> Keyingi mashq
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Qayta boshlash
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <h3 className="font-bold text-slate-900 mb-3">Mashqlar ketma-ketligi</h3>
        <div className="space-y-2">
          {routine.steps.map((st, idx) => {
            const isCurrent = idx === stepIndex;
            const isPast = idx < stepIndex;
            return (
              <div
                key={st.id}
                className={`p-3 rounded-xl border flex items-center justify-between text-sm ${
                  isCurrent
                    ? 'bg-emerald-50 border-emerald-400 font-bold text-slate-900'
                    : isPast
                    ? 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <span>
                  {idx + 1}. {st.exercise}
                </span>
                <span className="text-xs font-bold">{st.seconds} soniya</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
