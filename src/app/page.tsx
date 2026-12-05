const missions = [
  { number: "۰۱", title: "چشم‌های کاوشگر", subtitle: "با دقت بخوان!", icon: "🔎", color: "bg-sky-100", status: "شروع نشده" },
  { number: "۰۲", title: "کشف ماجرا", subtitle: "چه اتفاقی افتاده؟", icon: "🧩", color: "bg-amber-100", status: "قفل" },
  { number: "۰۳", title: "شکار سؤال", subtitle: "دنبال چه چیزی هستیم؟", icon: "🎯", color: "bg-rose-100", status: "قفل" },
  { number: "۰۴", title: "جمع‌آوری سرنخ", subtitle: "اطلاعات مهم را پیدا کن", icon: "🗺️", color: "bg-emerald-100", status: "قفل" },
  { number: "۰۵", title: "ارتباط سرنخ‌ها", subtitle: "سرنخ‌ها را به هم وصل کن", icon: "🔗", color: "bg-violet-100", status: "قفل" },
  { number: "۰۶", title: "انتخاب نقشه", subtitle: "راه حل را انتخاب کن", icon: "🧭", color: "bg-orange-100", status: "قفل" },
  { number: "۰۷", title: "بررسی نهایی", subtitle: "جوابت را بررسی کن", icon: "🏆", color: "bg-yellow-100", status: "قفل" },
];

export default function Home() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f4f8fc] text-slate-800">

      {/* Header */}
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-2xl text-white shadow-lg shadow-blue-200">
              🚀
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-blue-900">
                سوم‌شو
              </h1>
              <p className="text-xs font-medium text-slate-400">
                یادگیری با کشف کردن
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-8 text-sm font-bold text-slate-500 md:flex">
            <span className="cursor-pointer text-blue-600">پایگاه من</span>
            <span className="cursor-pointer hover:text-blue-600">ماموریت‌ها</span>
            <span className="cursor-pointer hover:text-blue-600">نشان‌های من</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-left sm:block">
              <p className="text-sm font-black">کاوشگر عزیز</p>
              <p className="text-xs text-slate-400">عضو آکادمی سوم‌شو</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-2xl">
              🧑🏻‍🚀
            </div>
          </div>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">

        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-l from-[#123d72] via-[#1767a5] to-[#22a5b5] p-7 text-white shadow-xl shadow-blue-100 md:p-12">

          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-bold">
              ✨ به پایگاه فرماندهی خوش آمدی
            </span>

            <h2 className="mt-6 text-3xl font-black leading-relaxed md:text-5xl">
              سلام کاوشگر کوچک!
              <br />
              آماده یک ماجراجویی تازه‌ای؟
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-8 text-blue-50 md:text-base">
              اینجا قرار است یاد بگیری با دقت فکر کنی،
              سرنخ‌ها را پیدا کنی و مثل یک کاوشگر واقعی
              مسئله‌های ریاضی را حل کنی.
            </p>

            <button className="mt-7 rounded-2xl bg-amber-400 px-8 py-4 font-black text-blue-950 shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-amber-300">
              شروع ماجراجویی ←
            </button>
          </div>

<div className="absolute left-6 top-1/2 hidden w-[min(38%,430px)] -translate-y-1/2 items-center justify-center gap-3 md:flex">

  <img
    src="/captain.png"
    alt="کاپیتان کاوش"
    className="w-3/5 object-contain drop-shadow-xl"
  />

  <img
    src="/rizo.png"
    alt="ریزو"
    className="w-2/5 object-contain drop-shadow-xl"
  />

</div>
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full border-[30px] border-white/5" />
        </section>

        {/* Stats */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-3xl">⭐</div>
            <div>
              <p className="text-xs font-bold text-slate-400">امتیازهای من</p>
              <p className="mt-1 text-2xl font-black">۰ <span className="text-sm text-slate-400">امتیاز</span></p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-3xl">🏅</div>
            <div>
              <p className="text-xs font-bold text-slate-400">نشان‌های من</p>
              <p className="mt-1 text-2xl font-black">۰ <span className="text-sm text-slate-400">نشان</span></p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-3xl">🧭</div>
            <div>
              <p className="text-xs font-bold text-slate-400">مأموریت‌های کامل‌شده</p>
              <p className="mt-1 text-2xl font-black">۰ <span className="text-sm text-slate-400">از ۷</span></p>
            </div>
          </div>

        </section>

        {/* Course */}
        <section className="mt-12">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <span className="text-xs font-black tracking-widest text-teal-600">MY LEARNING PATH</span>
              <h2 className="mt-2 text-2xl font-black text-slate-800">
                مسیر یادگیری من
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                قدم به قدم به یک حل‌کننده حرفه‌ای مسئله تبدیل شو.
              </p>
            </div>

            <span className="hidden rounded-xl bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 sm:block">
              دوره اول
            </span>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-slate-100 bg-white p-6 shadow-sm md:p-8">

            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-100 to-orange-200 text-5xl">
                  🔍
                </div>
                <div>
                  <span className="rounded-lg bg-amber-100 px-3 py-1 text-xs font-black text-amber-700">
                    دوره آموزشی
                  </span>
                  <h3 className="mt-3 text-xl font-black">کاوشگران درک مسئله</h3>
                  <p className="mt-2 text-sm text-slate-400">با کاپیتان کاوش و ریزو</p>
                </div>
              </div>

              <div className="rounded-2xl bg-blue-50 px-5 py-4">
                <p className="text-xs font-bold text-slate-500">پیشرفت دوره</p>
                <p className="mt-1 text-2xl font-black text-blue-700">۰٪</p>
              </div>

            </div>

            <div className="mt-8 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-0 rounded-full bg-teal-500" />
            </div>

            <div className="mt-3 flex justify-between text-xs font-bold text-slate-400">
              <span>شروع مسیر</span>
              <span>پایان دوره</span>
            </div>

          </div>
        </section>

        {/* Missions */}
        <section className="mt-12">

          <div className="mb-7">
            <span className="text-xs font-black tracking-widest text-orange-500">YOUR MISSIONS</span>
            <h2 className="mt-2 text-2xl font-black">نقشه مأموریت‌ها</h2>
            <p className="mt-2 text-sm text-slate-400">
              هر مأموریت یک مهارت تازه به تو یاد می‌دهد.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {missions.map((mission, index) => (
              <div
                key={mission.number}
                className={`group rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                  index === 0 ? "ring-2 ring-teal-400 ring-offset-2" : ""
                }`}
              >

                <div className="flex items-center justify-between">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${mission.color} text-3xl transition group-hover:scale-110`}>
                    {mission.icon}
                  </div>

                  <span className="text-sm font-black text-slate-300">
                    {mission.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-black">{mission.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{mission.subtitle}</p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className={`text-xs font-bold ${index === 0 ? "text-teal-600" : "text-slate-400"}`}>
                    {mission.status}
                  </span>

                  <span className="text-lg text-slate-400">
                    {index === 0 ? "←" : "🔒"}
                  </span>
                </div>

              </div>
            ))}

          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-slate-200 py-8 text-center">
          <p className="text-sm font-black text-blue-900">سوم‌شو | SEVOM SHOW</p>
          <p className="mt-2 text-xs text-slate-400">
            یادگیری، کشف کردن و لذت ساختن
          </p>
        </footer>

      </div>
    </main>
  );
}