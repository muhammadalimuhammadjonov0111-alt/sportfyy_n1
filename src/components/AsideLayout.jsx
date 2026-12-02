import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Trophy,
  Timer,
  Gamepad2,
  GraduationCap,
  Users,
  Swords,
  Flame,
  ShoppingBag,
  User,
  LogOut,
  Menu,
  X,
  Coins,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SafeImage from './SafeImage';

const NAV_ITEMS = [
  { to: '/', label: 'Reyting & Top', icon: Trophy, end: true },
  { to: '/workout', label: 'Online Mashq (Taymer)', icon: Timer },
  { to: '/games', label: 'Online O‘yinlar', icon: Gamepad2 },
  { to: '/courses', label: 'Kurslar & Jadval', icon: GraduationCap },
  { to: '/clubs', label: 'Klublar', icon: Users },
  { to: '/matches', label: 'Vyzovlar', icon: Swords },
  { to: '/challenges', label: 'Chellenjlar', icon: Flame },
  { to: '/shop', label: 'Do‘kon', icon: ShoppingBag },
  { to: '/profile', label: 'Profil', icon: User },
];

export default function AsideLayout({ children }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleLogout() {
    setMobileOpen(false);
    logout();
    navigate('/login', { replace: true });
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
      isActive
        ? 'bg-emerald-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Yuqori panel: chiqish tugmasi yuqori o'ng burchakda */}
      <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {currentUser && (
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Menyu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}

          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-sm">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-base text-slate-900 block leading-none">
                Sport Liga
              </span>
              <span className="text-[11px] text-slate-500">Maktab sport platformasi</span>
            </div>
          </Link>
        </div>

        {/* Yuqori o'ng burchak: balans, foydalanuvchi va Chiqish tugmasi */}
        <div className="flex items-center gap-2.5">
          {currentUser ? (
            <>
              <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold">
                <span className="inline-flex items-center gap-1 text-amber-600">
                  <Flame className="w-3.5 h-3.5" />
                  {currentUser.xp} XP
                </span>
                <span className="text-slate-300">|</span>
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <Coins className="w-3.5 h-3.5" />
                  {currentUser.coins}
                </span>
              </div>

              <Link
                to="/profile"
                className="hidden md:flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2.5 py-1.5 rounded-xl transition"
              >
                <SafeImage
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span className="text-xs font-semibold text-slate-800">{currentUser.name}</span>
                {currentUser.role === 'admin' && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700">
                    <ShieldCheck className="w-3 h-3" /> Admin
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Chiqish</span>
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                Kirish
              </Link>
              <Link
                to="/register"
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700"
              >
                Ro‘yxatdan o‘tish
              </Link>
            </div>
          )}
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Chap yon panel (Aside) — desktopda doimiy */}
        {currentUser && (
          <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between bg-white border-r border-slate-200 p-4">
            <div className="space-y-1">
              <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Bo‘limlar
              </p>
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={linkClass}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>

            <div className="mt-6 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
              <SafeImage
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-10 h-10 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{currentUser.name}</p>
                <p className="text-[11px] text-slate-500">
                  @{currentUser.username} • {currentUser.className}
                </p>
              </div>
            </div>
          </aside>
        )}

        {/* Mobil yon menyu (Aside drawer) */}
        {currentUser && mobileOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-900/40"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="relative z-10 w-64 bg-white h-full border-r border-slate-200 p-4 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
                  <span className="font-bold text-sm text-slate-900">Menyu</span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setMobileOpen(false)}
                      className={linkClass}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* Asosiy kontent */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
