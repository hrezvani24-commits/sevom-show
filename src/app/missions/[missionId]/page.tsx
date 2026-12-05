import Link from "next/link";
import { notFound } from "next/navigation";

const missions: Record<
  string,
  { title: string; subtitle: string; description: string; icon: string }
> = {
  "0": {
    title: "پایگاه کاوش",
    subtitle: "آماده‌سازی برای شروع",
    description: "به دنیای کاوشگران خوش آمدی! ماجراجویی تو از اینجا آغاز می‌شود.",
    icon: "🚀",
  },
  "1": {
    title: "چشم‌های کاوشگر",
    subtitle: "خواندن دقیق مسئله",
    description: "یاد می‌گیری با دقت بخوانی و اطلاعات مهم را پیدا کنی.",
    icon: "🔎",
  },
  "2": {
    title: "کشف ماجرا",
    subtitle: "فهمیدن اتفاق مسئله",
    description: "باید بفهمی در مسئله چه اتفاقی افتاده است.",
    icon: "🧩",
  },
  "3": {
    title: "شکار سؤال",
    subtitle: "پیدا کردن خواسته اصلی",
    description: "یاد می‌گیری سؤال اصلی مسئله را پیدا کنی.",
    icon: "🎯",
  },
  "4": {
    title: "جمع‌آوری سرنخ",
    subtitle: "پیدا کردن اطلاعات مهم",
    description: "اطلاعات لازم را از میان داده‌های مسئله جدا می‌کنی.",
    icon: "💎",
  },
  "5": {
    title: "ارتباط سرنخ‌ها",
    subtitle: "کشف ارتباط اطلاعات",
    description: "ارتباط میان اطلاعات مسئله را کشف می‌کنی.",
    icon: "🔗",
  },
  "6": {
    title: "انتخاب نقشه",
    subtitle: "انتخاب راه‌حل مناسب",
    description: "برای حل مسئله بهترین مسیر را انتخاب می‌کنی.",
    icon: "🗺️",
  },
  "7": {
    title: "بررسی نهایی",
    subtitle: "اطمینان از پاسخ",
    description: "پاسخت را بررسی می‌کنی و مأموریت را به پایان می‌رسانی.",
    icon: "🏆",
  },
};

export default async function MissionPage({
  params,
}: {
  params: Promise<{ missionId: string }>;
}) {
  const { missionId } = await params;
  const mission = missions[missionId];

  if (!mission) {
    notFound();
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f4f3ff] px-5 py-10"
    >
      <div className="mx-auto max-w-5xl">

        <Link
          href="/missions"
          className="mb-8 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-600 shadow-sm"
        >
          ← بازگشت به نقشه مأموریت‌ها
        </Link>

        <section className="overflow-hidden rounded-[32px] bg-gradient-to-l from-[#211b50] to-[#4548dc] p-8 text-white shadow-xl md:p-14">

          <div className="mb-8 flex items-center justify-between">
            <span className="rounded-full bg-white/15 px-5 py-2 text-sm">
              مأموریت شماره {missionId}
            </span>

            <span className="text-4xl">{mission.icon}</span>
          </div>

          <h1 className="mb-4 text-3xl font-black md:text-5xl">
            {mission.title}
          </h1>

          <h2 className="mb-6 text-xl font-bold text-amber-300">
            {mission.subtitle}
          </h2>

          <p className="max-w-2xl text-lg leading-10 text-white/85">
            {mission.description}
          </p>

        </section>

        <section className="mt-8 rounded-[28px] bg-white p-8 shadow-sm">

          <h2 className="mb-3 text-xl font-black text-slate-800">
            برنامه این مأموریت
          </h2>

          <p className="mb-8 leading-8 text-slate-500">
            در هر مأموریت سه ایستگاه آموزشی پیش روی تو قرار دارد.
          </p>

          <div className="grid gap-5 md:grid-cols-3">

            {[
              {
                number: "۰۱",
                title: "آموزش و کشف",
                text: "یادگیری مهارت جدید با کمک کاپیتان کاوش",
              },
              {
                number: "۰۲",
                title: "تمرین و بازی",
                text: "تمرین تعاملی برای تسلط بر مهارت",
              },
              {
                number: "۰۳",
                title: "چالش پایانی",
                text: "انجام چالش و دریافت نشان مأموریت",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6"
              >
                <span className="text-sm font-black text-indigo-500">
                  {step.number}
                </span>

                <h3 className="my-3 font-black text-slate-800">
                  {step.title}
                </h3>

                <p className="text-sm leading-7 text-slate-500">
                  {step.text}
                </p>
              </div>
            ))}

          </div>

        </section>

      </div>
    </main>
  );
}