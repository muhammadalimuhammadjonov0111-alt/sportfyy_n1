import React, { useState } from 'react';
import { ShoppingBag, Coins, CheckCircle2, AlertCircle } from 'lucide-react';
import { SHOP_ITEMS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import SafeImage from '../components/SafeImage';

export default function ShopPage() {
  const { currentUser, updateUserStats } = useAuth();
  const [boughtIds, setBoughtIds] = useState([]);
  const [message, setMessage] = useState('');

  function handleBuy(item) {
    const balance = currentUser?.coins || 0;
    if (balance < item.price) {
      setMessage(
        `"${item.name}" uchun mablag‘ yetarli emas (kerak: ${item.price}, sizda: ${balance}).`
      );
      return;
    }
    updateUserStats({ coinsDelta: -item.price });
    setBoughtIds((prev) => [...prev, item.id]);
    setMessage(`"${item.name}" muvaffaqiyatli olindi!`);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-emerald-600" />
            Liga Do‘koni
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Yig‘ilgan tangalaringiz evaziga sovg‘a va kuponlar oling
          </p>
        </div>
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-xl text-sm font-bold">
          <Coins className="w-4 h-4" /> Balans: {currentUser?.coins ?? 0} tanga
        </div>
      </div>

      {message && (
        <div className="mb-5 p-3.5 rounded-xl bg-slate-900 text-white text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
          <span>{message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SHOP_ITEMS.map((item) => {
          const isBought = boughtIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <SafeImage src={item.img} alt={item.name} className="w-full h-44 object-cover" />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${item.accent}`}>
                      {item.badge}
                    </span>
                    <span className="text-xs text-slate-500">{item.stock}</span>
                  </div>
                  <h2 className="text-base font-bold text-slate-900">{item.name}</h2>
                  <p className="text-xs text-slate-600 mt-1">{item.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="font-bold text-emerald-700">{item.price} tanga</span>
                <button
                  type="button"
                  onClick={() => handleBuy(item)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  {isBought ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Yana olish
                    </>
                  ) : (
                    'Sotib olish'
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
