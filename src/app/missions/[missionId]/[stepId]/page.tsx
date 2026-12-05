import Link from "next/link";
import { notFound } from "next/navigation";
import LearningLab from "./learning-lab";
const steps: Record<
  string,
  {
    title: string;
    subtitle: string;
    description: string;
    icon: string;
    color: string;
    mission: string;
  }
> = {
  "1": {
    title: "آموزش و کشف",
    subtitle: "اول یاد بگیر، بعد کشف کن!",
    description:
      "در این ایستگاه با کمک کاپیتان کاوشگر و ریزو، مهارت تازه‌ای یاد می‌گیری.",
    icon: "🔎",
    color: "from-indigo-600 to-blue-500",
    mission: "چشم‌های کاوشگر",
  },
  "2": {
    title: "تمرین و بازی",
    subtitle: "وقت تمرین و ماجراجویی است!",
    description:
      "حالا باید آموخته‌هایت را در بازی‌ها و تمرین‌های جذاب به کار بگیری.",
    icon: "🎮",
    color: "from-purple-600 to-indigo-500",
    mission: "چشم‌های کاوشگر",
  },
  "3": {
    title: "چالش پایانی",
    subtitle: "آماده‌ای توانایی خودت را نشان بدهی؟",
    description:
      "در این ایستگاه باید بدون کمک مستقیم، مهارت جدیدت را به نمایش بگذاری.",
    icon: "🏆",
    color: "from-amber-500 to-orange-500",
    mission: "چشم‌های کاوشگر",
  },
};

export default async function StepPage({
  params,
}: {
  params: Promise<{ missionId: string; stepId: string }>;
}) {
  const { missionId, stepId } = await params;

  const step = steps[stepId];

  if (!step) {
    notFound();
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f4f3ff] px-4 py-8 md:px-8"
    >
      <div className="mx-auto max-w-6xl">

        {/* نوار بالایی */}

        <div className="mb-6 flex items-center justify-between gap-3">

          <Link
            href={`/missions/${missionId}`}
            className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-600 shadow-sm transition hover:-translate-y-1"
          >
            ← بازگشت به مأموریت
          </Link>

          <div className="rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-600 shadow-sm">
            مأموریت {missionId} | ایستگاه {stepId}
          </div>

        </div>

        {/* معرفی ایستگاه */}

        <section
          className={`relative overflow-hidden rounded-[32px] bg-gradient-to-l ${step.color} p-8 text-white shadow-xl md:p-12`}
        >

          <div className="absolute -left-10 -top-10 h-52 w-52 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10">

            <div className="mb-8 flex items-center justify-between">

              <span className="rounded-full bg-white/20 px-5 py-2 text-sm font-bold">
                {step.mission}
              </span>

              <span className="text-5xl">
                {step.icon}
              </span>

            </div>

            <p className="mb-3 text-sm font-bold text-white/75">
              ایستگاه آموزشی {stepId}
            </p>

            <h1 className="mb-4 text-3xl font-black md:text-5xl">
              {step.title}
            </h1>

            <h2 className="mb-5 text-xl font-bold text-amber-300">
              {step.subtitle}
            </h2>

            <p className="max-w-2xl text-base leading-9 text-white/90 md:text-lg">
              {step.description}
            </p>

          </div>

        </section>

        {/* مسیر یادگیری */}

        <section className="mt-8 rounded-[28px] bg-white p-6 shadow-sm md:p-9">

          <div className="mb-7">

            <h2 className="text-2xl font-black text-slate-800">
              نقشه راه این ایستگاه
            </h2>

            <p className="mt-2 text-sm leading-8 text-slate-500">
              برای موفقیت در این ایستگاه، سه گام پیش رو داری.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {/* گام اول */}

            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6">

              <div className="mb-4 text-3xl">
                📚
              </div>

              <span className="text-sm font-bold text-indigo-500">
                گام اول
              </span>

              <h3 className="mb-3 mt-2 text-lg font-black text-slate-800">
                کشف و یادگیری
              </h3>

              <p className="text-sm leading-8 text-slate-500">
                با مفهوم جدید آشنا شو و نکته‌های مهم را یاد بگیر.
              </p>

            </div>

            {/* گام دوم */}

            <div className="rounded-2xl border border-purple-100 bg-purple-50/70 p-6">

              <div className="mb-4 text-3xl">
                🧩
              </div>

              <span className="text-sm font-bold text-purple-500">
                گام دوم
              </span>

              <h3 className="mb-3 mt-2 text-lg font-black text-slate-800">
                تمرین و تجربه
              </h3>

              <p className="text-sm leading-8 text-slate-500">
                با انجام فعالیت‌های جذاب، آموخته‌هایت را امتحان کن.
              </p>

            </div>

            {/* گام سوم */}

            <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-6">

              <div className="mb-4 text-3xl">
                🏆
              </div>

              <span className="text-sm font-bold text-amber-600">
                گام سوم
              </span>

              <h3 className="mb-3 mt-2 text-lg font-black text-slate-800">
                چالش نهایی
              </h3>

              <p className="text-sm leading-8 text-slate-500">
                مهارتت را به کار بگیر و برای دریافت نشان آماده شو.
              </p>

            </div>

          </div>

        </section>

        {/* شخصیت‌های همراه */}

        <section className="mt-8 grid gap-5 md:grid-cols-2">

          <div className="flex items-center gap-5 rounded-3xl bg-white p-6 shadow-sm">

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-indigo-50">
              <span className="text-5xl">🧑‍🚀</span>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-black text-slate-800">
                کاپیتان کاوشگر
              </h3>

              <p className="text-sm leading-7 text-slate-500">
                راهنمای تو در مسیر یادگیری و کشف مهارت‌های تازه.
              </p>
            </div>

          </div>

          <div className="flex items-center gap-5 rounded-3xl bg-white p-6 shadow-sm">

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-amber-50">
              <span className="text-5xl">🦊</span>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-black text-slate-800">
                ریزو
              </h3>

              <p className="text-sm leading-7 text-slate-500">
                دوست بازیگوش و کنجکاوی که در طول مأموریت همراه توست.
              </p>
            </div>

          </div>

        </section>

        {/* شروع آموزش */}

        <section className="mt-8 rounded-[28px] bg-slate-900 p-8 text-center text-white shadow-xl md:p-12">

          <div className="mb-4 text-5xl">
            🚀
          </div>

          <h2 className="mb-4 text-2xl font-black md:text-3xl">
            آماده‌ای کاوش را شروع کنی؟
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-sm leading-8 text-white/70">
            هر کشف بزرگ با یک قدم کوچک شروع می‌شود.
            آماده باش تا چیزهای تازه‌ای یاد بگیری!
          </p>

          <a
            href="#learning"
            className="inline-flex rounded-2xl bg-amber-400 px-9 py-4 font-black text-slate-900 shadow-lg transition hover:-translate-y-1 hover:bg-amber-300"
          >
            شروع ماجراجویی ←
          </a>

        </section>

        {/* محل محتوای آموزشی */}

        <div id="learning">
  <LearningLab />
</div>

        {/* پاورقی */}

        <footer className="py-8 text-center text-xs text-slate-400">
          سوم‌شو | دنیای یادگیری و ماجراجویی
        </footer>

      </div>
    </main>
  );
}