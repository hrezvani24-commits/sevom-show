"use client";

import { useState } from "react";

const missions = [
  { id: 0, title: "پایگاه کاوش", subtitle: "آماده‌سازی برای شروع", icon: "🚀", status: "شروع" },
  { id: 1, title: "چشم‌های کاوشگر", subtitle: "خواندن دقیق مسئله", icon: "🔍", status: "قفل" },
  { id: 2, title: "کشف ماجرا", subtitle: "فهمیدن اتفاق مسئله", icon: "🧩", status: "قفل" },
  { id: 3, title: "شکار سؤال", subtitle: "پیدا کردن خواسته اصلی", icon: "🎯", status: "قفل" },
  { id: 4, title: "جمع‌آوری سرنخ", subtitle: "پیدا کردن اطلاعات مهم", icon: "💎", status: "قفل" },
  { id: 5, title: "ارتباط سرنخ‌ها", subtitle: "کشف ارتباط اطلاعات", icon: "🔗", status: "قفل" },
  { id: 6, title: "انتخاب نقشه", subtitle: "انتخاب راه حل مناسب", icon: "🗺️", status: "قفل" },
  { id: 7, title: "بررسی نهایی", subtitle: "اطمینان از پاسخ", icon: "🏆", status: "قفل" },
];

export default function MissionsPage() {
  const [selected, setSelected] = useState(0);

  return (
    <main dir="rtl" className="min-h-screen bg-[#f3f6fc] text-slate-800">

      {/* Header */}
      <header className="bg-white border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-indigo-900">
              آکادمی سوم‌شو
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              باشگاه کاوشگران کوچک
            </p>
          </div>

          <div className="rounded-2xl bg-amber-50 px-4 py-2 text-amber-700 font-bold">
            ⭐ ۰ امتیاز
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 pt-10">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-l from-indigo-950 via-indigo-800 to-blue-700 p-7 md:p-12 text-white shadow-xl">

          <div className="relative z-10 max-w-xl">
            <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-sm mb-5">
              دوره آموزشی درک مسئله و حل مسئله
            </span>

            <h2 className="text-3xl md:text-4xl font-black leading-relaxed">
              سلام کاوشگر کوچک!
            </h2>

            <p className="mt-4 text-blue-100 leading-8">
              آماده‌ای با کمک کاپیتان کاوش و ریزو،
              راز مسئله‌های ریاضی را کشف کنی؟
              هر مأموریت تو را یک قدم به قهرمان حل مسئله شدن نزدیک‌تر می‌کند.
            </p>

            <button
              onClick={() => setSelected(0)}
              className="mt-7 rounded-2xl bg-amber-400 px-7 py-3 font-black text-indigo-950 hover:bg-amber-300 transition"
            >
              شروع ماجراجویی ←
            </button>
          </div>

          <div className="absolute left-0 bottom-0 hidden md:flex items-end gap-2 opacity-95">
            <img
              src="/captain.png"
              alt="کاپیتان کاوش"
              className="h-64 w-auto object-contain"
            />
            <img
              src="/rizo.png"
              alt="ریزو"
              className="h-36 w-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="max-w-7xl mx-auto px-5 mt-8">
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">

          <div className="flex justify-between items-center mb-4">
            <h3 className="font-black text-lg">مسیر پیشرفت من</h3>
            <span className="text-sm text-indigo-600 font-bold">
              ۰ از ۸ مأموریت
            </span>
          </div>

          <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full w-0 bg-gradient-to-l from-emerald-400 to-teal-500 rounded-full" />
          </div>

          <p className="text-xs text-slate-400 mt-3">
            با تکمیل هر مأموریت، نشان افتخار خودت را دریافت کن!
          </p>
        </div>
      </section>

      {/* Missions */}
      <section className="max-w-7xl mx-auto px-5 py-10">

        <div className="mb-7">
          <h2 className="text-2xl font-black">نقشه مأموریت‌ها</h2>
          <p className="text-slate-500 mt-2">
            هشت ایستگاه برای تبدیل شدن به یک کاوشگر حرفه‌ای
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {missions.map((mission) => (
            <button
              key={mission.id}
              onClick={() => setSelected(mission.id)}
              className={`relative text-right rounded-3xl border-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                selected === mission.id
                  ? "border-indigo-500 bg-indigo-50 shadow-md"
                  : "border-slate-100 bg-white"
              }`}
            >

              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400">
                  مأموریت {mission.id}
                </span>

                <span className="text-3xl">{mission.icon}</span>
              </div>

              <h3 className="font-black text-lg mt-5">
                {mission.title}
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                {mission.subtitle}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <span className={`text-xs font-bold rounded-full px-3 py-2 ${
                  mission.id === 0
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-500"
                }`}>
                  {mission.id === 0 ? "آماده شروع" : "در مسیر"}
                </span>

                <span className="text-indigo-500 text-xl">←</span>
              </div>

            </button>
          ))}

        </div>
      </section>

      {/* Selected Mission */}
      <section className="max-w-7xl mx-auto px-5 pb-12">

        <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-7">

          <div className="flex items-center gap-4">
            <div className="text-4xl">
              {missions[selected].icon}
            </div>

            <div>
              <p className="text-xs text-indigo-500 font-bold">
                ایستگاه انتخاب‌شده
              </p>
              <h3 className="text-xl font-black mt-1">
                {missions[selected].title}
              </h3>
            </div>
          </div>

          <p className="text-slate-500 mt-5 leading-8">
            {selected === 0
              ? "به پایگاه کاوش خوش آمدی! اینجا نقطه شروع ماجراجویی توست. آماده شو تا با قوانین باشگاه و مسیر یادگیری آشنا شوی."
              : "این مأموریت در مسیر یادگیری تو قرار دارد. ابتدا مأموریت‌های قبلی را پشت سر بگذار و مهارت‌های کاوشگری خودت را تقویت کن."}
          </p>

          <button
            disabled={selected !== 0}
            className="mt-6 rounded-2xl bg-indigo-600 px-8 py-3 font-bold text-white disabled:bg-slate-200 disabled:text-slate-400 transition"
          >
            {selected === 0 ? "ورود به پایگاه کاوش ←" : "این مأموریت هنوز باز نشده است"}
          </button>

        </div>
      </section>

      <footer className="text-center text-xs text-slate-400 pb-8">
        سوم‌شو | یادگیری با کشف، تجربه و بازی
      </footer>

    </main>
  );
}