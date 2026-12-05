"use client";

import { useState } from "react";

const questions = [
  {
    title: "اول خوب نگاه کن!",
    description:
      "در کتابخانه مدرسه ۳ جعبه مداد رنگی وجود دارد. در هر جعبه ۶ مداد است. همچنین ۴ مداد روی میز قرار دارد.",
    question: "چند مداد داخل جعبه‌ها وجود دارد؟",
    options: [
      "تعداد مدادهای روی میز",
      "تعداد مدادهای داخل جعبه‌ها",
      "تعداد کل مدادها",
    ],
    correct: 1,
    hint: "به کلمه «داخل جعبه‌ها» دقت کن!",
    explanation:
      "آفرین! سؤال از ما تعداد مدادهای داخل جعبه‌ها را می‌خواهد، نه مدادهای روی میز.",
  },
  {
    title: "اطلاعات مهم را پیدا کن!",
    description:
      "۳ جعبه مداد داریم و در هر جعبه ۶ مداد وجود دارد. ۴ مداد هم روی میز است.",
    question: "برای پاسخ به سؤال قبلی، به کدام اطلاعات نیاز داریم؟",
    options: [
      "۳ جعبه و ۶ مداد در هر جعبه",
      "۴ مداد روی میز",
      "فقط عدد ۶",
    ],
    correct: 0,
    hint: "تعداد جعبه‌ها و تعداد مدادهای هر جعبه را کنار هم ببین.",
    explanation:
      "درست است! تعداد جعبه‌ها و تعداد مدادهای هر جعبه اطلاعات مهم مسئله هستند.",
  },
  {
    title: "حالا فکر کن!",
    description:
      "۳ جعبه داریم و در هر جعبه ۶ مداد وجود دارد.",
    question: "برای پیدا کردن تعداد مدادهای داخل جعبه‌ها چه عملی انجام می‌دهیم؟",
    options: ["۶ + ۳", "۶ × ۳", "۶ - ۳"],
    correct: 1,
    hint: "سه گروه مساوی داریم. هر گروه ۶ مداد دارد.",
    explanation:
      "عالی! چون سه گروه مساوی داریم، از ضرب استفاده می‌کنیم.",
  },
];

export default function LearningLab() {
  const [stage, setStage] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[stage];

  function checkAnswer() {
    if (selected === null || checked) return;

    setChecked(true);

    if (selected === current.correct) {
      setScore((previous) => previous + 1);
    }
  }

  function nextStage() {
    if (stage < questions.length - 1) {
      setStage((previous) => previous + 1);
      setSelected(null);
      setChecked(false);
    } else {
      setFinished(true);
    }
  }

  function restart() {
    setStage(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  }

  return (
    <section
      id="learning"
      dir="rtl"
      className="mt-8 overflow-hidden rounded-[28px] border border-indigo-100 bg-white shadow-xl"
    >
      {/* نوار بالایی */}

      <div className="bg-gradient-to-l from-indigo-700 via-blue-600 to-sky-500 p-6 text-white md:p-9">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold">
            🔭 آزمایشگاه کاوش
          </span>

          <span className="text-sm font-bold">
            ⭐ امتیاز: {score}
          </span>
        </div>

        <div className="mt-7 flex items-center gap-4">
          <div className="text-5xl">🧑‍🚀</div>

          <div>
            <h2 className="text-2xl font-black md:text-3xl">
              مأموریت چشم‌های کاوشگر
            </h2>

            <p className="mt-2 text-sm text-blue-100">
              قبل از حل مسئله، باید آن را خوب بشناسیم!
            </p>
          </div>
        </div>

        {/* نوار پیشرفت */}

        <div className="mt-7">
          <div className="mb-2 flex justify-between text-xs">
            <span>پیشرفت مأموریت</span>
            <span>
              {finished ? 100 : ((stage + 1) / questions.length) * 100}٪
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-yellow-400 transition-all duration-500"
              style={{
                width: `${finished ? 100 : ((stage + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="p-5 md:p-9">

        {!finished ? (
          <>
            {/* شخصیت‌ها */}

            <div className="mb-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-blue-50 p-4 text-center">
                <div className="text-4xl">🧑‍🚀</div>
                <h3 className="mt-2 font-black text-blue-800">
                  کاپیتان کاوشگر
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  آماده‌ای راز این مسئله را کشف کنیم؟
                </p>
              </div>

              <div className="rounded-2xl bg-orange-50 p-4 text-center">
                <div className="text-4xl">🦊</div>
                <h3 className="mt-2 font-black text-orange-700">
                  ریزو
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  من هم همراهت هستم! بیا با دقت فکر کنیم.
                </p>
              </div>
            </div>

            {/* مرحله فعلی */}

            <div className="rounded-2xl border border-indigo-100 bg-slate-50 p-5 md:p-7">

              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-lg bg-indigo-100 px-3 py-2 text-xs font-black text-indigo-700">
                  مرحله {stage + 1} از ۳
                </span>

                <span className="text-2xl">
                  {stage === 0 ? "🔍" : stage === 1 ? "🧩" : "🧠"}
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-800">
                {current.title}
              </h3>

              <div className="mt-5 rounded-xl border border-blue-100 bg-white p-5">
                <p className="text-sm font-medium leading-9 text-slate-700">
                  {current.description}
                </p>
              </div>

              <div className="mt-5 rounded-xl bg-amber-50 p-5">
                <p className="mb-2 text-xs font-bold text-amber-700">
                  🎯 مأموریت تو:
                </p>

                <p className="text-base font-black leading-8 text-slate-800">
                  {current.question}
                </p>
              </div>

              {/* گزینه‌ها */}

              <div className="mt-7 space-y-3">
                {current.options.map((option, index) => {
                  const isCorrect = index === current.correct;
                  const isSelected = selected === index;

                  let style =
                    "border-slate-200 bg-white hover:border-indigo-400";

                  if (isSelected && !checked) {
                    style =
                      "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200";
                  }

                  if (checked && isSelected && isCorrect) {
                    style =
                      "border-green-500 bg-green-50 text-green-800";
                  }

                  if (checked && isSelected && !isCorrect) {
                    style =
                      "border-red-400 bg-red-50 text-red-800";
                  }

                  return (
                    <button
                      key={index}
                      disabled={checked}
                      onClick={() => setSelected(index)}
                      className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-right text-sm font-bold transition-all ${style}`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100">
                        {["الف", "ب", "ج"][index]}
                      </span>

                      {option}

                      {checked && isCorrect && (
                        <span className="mr-auto">✅</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* راهنمای ریزو */}

              {!checked && (
                <div className="mt-5 rounded-xl border border-dashed border-orange-300 bg-orange-50 p-4">
                  <p className="text-sm leading-7 text-orange-800">
                    🦊 راهنمایی ریزو: {current.hint}
                  </p>
                </div>
              )}

              {/* بازخورد */}

              {checked && (
                <div
                  className={`mt-5 rounded-xl p-5 ${
                    selected === current.correct
                      ? "bg-green-50"
                      : "bg-red-50"
                  }`}
                >
                  <h4 className="font-black">
                    {selected === current.correct
                      ? "🎉 آفرین کاوشگر!"
                      : "🧐 یک بار دیگر فکر کن!"}
                  </h4>

                  <p className="mt-3 text-sm leading-8 text-slate-700">
                    {current.explanation}
                  </p>

                  {selected !== current.correct && (
                    <p className="mt-2 text-xs text-slate-500">
                      پاسخ درست با علامت سبز مشخص شده است.
                    </p>
                  )}
                </div>
              )}

              {/* دکمه‌ها */}

              <div className="mt-7 flex flex-wrap gap-3">
                {!checked ? (
                  <button
                    onClick={checkAnswer}
                    disabled={selected === null}
                    className="flex-1 rounded-xl bg-indigo-600 px-6 py-4 font-black text-white shadow-lg transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    بررسی پاسخ 🔍
                  </button>
                ) : (
                  <button
                    onClick={nextStage}
                    className="flex-1 rounded-xl bg-amber-400 px-6 py-4 font-black text-slate-900 shadow-lg transition hover:bg-amber-500"
                  >
                    {stage === 2
                      ? "پایان مأموریت 🏆"
                      : "رفتن به مرحله بعد ←"}
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (

          /* پایان مأموریت */

          <div className="py-12 text-center">
            <div className="text-7xl">🏆</div>

            <h2 className="mt-6 text-2xl font-black text-indigo-800">
              مأموریت به پایان رسید!
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-slate-600">
              تو یاد گرفتی قبل از حل مسئله، سؤال را پیدا کنی،
              اطلاعات مهم را تشخیص بدهی و درباره راه‌حل فکر کنی.
            </p>

            <div className="mx-auto mt-7 max-w-xs rounded-2xl bg-amber-50 p-6">
              <div className="text-4xl">⭐</div>

              <p className="mt-3 font-black text-amber-800">
                امتیاز تو
              </p>

              <p className="mt-2 text-3xl font-black text-amber-600">
                {score} از ۳
              </p>
            </div>

            <button
              onClick={restart}
              className="mt-8 rounded-xl bg-indigo-600 px-8 py-4 font-black text-white shadow-lg hover:bg-indigo-700"
            >
              🔄 تکرار مأموریت
            </button>
          </div>
        )}
      </div>
    </section>
  );
}