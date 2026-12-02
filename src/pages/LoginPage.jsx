import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn, AlertCircle, CheckCircle2, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, users } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const redirectTo = location.state?.from?.pathname || '/';

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const res = login({ identifier, password });
    if (!res.ok) {
      setError(res.message);
      return;
    }

    setSuccess(res.message);
    setTimeout(() => {
      navigate(redirectTo, { replace: true });
    }, 300);
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Tizimga kirish</h1>
            <p className="text-xs text-slate-500">
              Ro‘yxatdan o‘tgan login, email yoki ismingiz bilan kiring
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Login, Email yoki Ism-familiya
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="masalan: jasurbek yoki admin"
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Parol</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parolingizni kiriting"
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Kirish
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-slate-100 text-center text-sm text-slate-600">
          Akkauntingiz yo‘qmi?{' '}
          <Link to="/register" className="font-semibold text-emerald-600 hover:underline">
            Ro‘yxatdan o‘tish
          </Link>
        </div>

        <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 space-y-1">
          <p className="font-semibold text-slate-700">Test akkauntlar:</p>
          <p>O‘quvchi: login <code className="text-slate-800">jasurbek</code> • parol <code className="text-slate-800">123</code></p>
          <p>Admin: login <code className="text-slate-800">admin</code> • parol <code className="text-slate-800">1qa2ws3ed4rf5tg</code></p>
          <p>Jami akkauntlar: <strong>{users.length}</strong> ta</p>
        </div>
      </div>
    </div>
  );
}
