import React, { useState } from 'react';
import { BookOpen, CalendarClock, CheckCircle2, GraduationCap } from 'lucide-react';
import { SPORT_COURSES, TEACHER_SCHEDULE } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import SafeImage from '../components/SafeImage';

const DAYS_ORDER = [
  'Yakshanba',
  'Dushanba',
  'Seshanba',
  'Chorshanba',
  'Payshanba',
  'Juma',
  'Shanba',
];

export default function CoursesPage() {
  const { updateUserStats } = useAuth();
  const todayName = DAYS_ORDER[new Date().getDay()];

  const [selectedDay, setSelectedDay] = useState(todayName);
  const [enrolledIds, setEnrolledIds] = useState([]);

  const todayLessons = TEACHER_SCHEDULE.filter((item) => item.day === selectedDay);

  function handleEnroll(course) {
    if (enrolledIds.includes(course.id)) return;
    setEnrolledIds((prev) => [...prev, course.id]);
    updateUserStats({ xpDelta: Math.round(course.xpReward / 4), coinsDelta: 25 });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <CalendarClock className="w-6 h-6 text-indigo-600" />
            Haftalik Ustozlar Dars Jadvali
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Bugun: <strong className="text-emerald-700">{todayName}</strong> • Kunni tanlab qaysi ustozning darsi borligini ko‘ring
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {DAYS_ORDER.slice(1).concat(DAYS_ORDER.slice(0, 1)).map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedDay === day
                  ? 'bg-indigo-600 text-white'
                  : day === todayName
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {day} {day === todayName ? '(Bugun)' : ''}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {todayLessons.map((lesson) => (
            <div
              key={lesson.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden"
            >
              <SafeImage src={lesson.img} alt={lesson.teacher} className="w-full h-36 object-cover" />
              <div className="p-4 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-700">{lesson.day} • {lesson.time}</span>
                  <span className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-semibold">
                    {lesson.status}
                  </span>
                </div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Ustoz: {lesson.teacher}
                </h2>
                <p className="text-sm text-slate-700">{lesson.subject}</p>
                <p className="text-xs text-slate-500">
                  Joy: <strong>{lesson.room}</strong> • Sinflar: <strong>{lesson.classes}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-emerald-600" />
            Sport Kurslari va Dasturlar
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Kuch, tezlik, refleks va chidamlilik bo‘yicha maxsus kurslarga yoziling
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SPORT_COURSES.map((course) => {
            const enrolled = enrolledIds.includes(course.id);
            return (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <SafeImage src={course.img} alt={course.title} className="w-full h-44 object-cover" />
                  <div className="p-6 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700">
                        {course.category} • {course.level}
                      </span>
                      <span className="font-bold text-amber-600">+{course.xpReward} XP</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">{course.title}</h3>
                    <p className="text-xs text-slate-500">
                      Ustoz: <strong>{course.instructor}</strong> • {course.lessons} ta dars
                    </p>
                    <p className="text-sm text-slate-600">{course.summary}</p>

                    <ul className="pt-2 space-y-1 text-xs text-slate-700 list-disc list-inside">
                      {course.modules.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => handleEnroll(course)}
                    disabled={enrolled}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      enrolled
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {enrolled ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Kursga yozildingiz
                      </>
                    ) : (
                      <>
                        <BookOpen className="w-4 h-4" /> Kursni boshlash
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
