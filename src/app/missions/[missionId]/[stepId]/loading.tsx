export default function Loading() {
  return (
    <main
      dir="rtl"
      className="min-h-screen flex items-center justify-center bg-[#f4f3ff]"
    >
      <div className="text-center">
        <div className="text-5xl mb-4 animate-bounce">
          🚀
        </div>

        <h2 className="text-xl font-bold text-indigo-700">
          کاپیتان در حال آماده‌سازی مأموریت است...
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          ریزو کمی صبر کن!
        </p>
      </div>
    </main>
  );
}