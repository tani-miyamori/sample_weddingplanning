"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Fields = {
  name: string;
  email: string;
  date: string;
  message: string;
};

const empty: Fields = { name: "", email: "", date: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [sent, setSent] = useState(false);

  function validate(v: Fields) {
    const e: Partial<Fields> = {};
    if (!v.name.trim()) e.name = "お名前をご入力ください";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
      e.email = "メールアドレスをご確認ください";
    if (!v.message.trim()) e.message = "メッセージをご入力ください";
    return e;
  }

  function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length === 0) {
      // ダミー送信（実APIには未接続）
      setSent(true);
      setValues(empty);
    }
  }

  const field =
    "w-full rounded-xl border border-rosegold/20 bg-milk/70 px-5 py-3.5 font-mincho text-sm text-ink outline-none transition-all duration-300 placeholder:text-ink-soft/60 focus:border-rosegold focus:bg-milk focus:ring-2 focus:ring-rosegold-light/30";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[20px] border border-rosegold/12 bg-milk/60 p-8 backdrop-blur-sm sm:p-10"
    >
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center py-12 text-center"
          >
            <div className="hairline mb-8 w-20" />
            <h3 className="font-serif text-3xl text-gilt">Thank you</h3>
            <p className="mt-5 font-mincho text-sm leading-loose text-ink-soft">
              お問い合わせありがとうございます。
              <br />
              担当者より追ってご連絡を差し上げます。
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-10 font-serif text-sm tracking-[0.16em] text-rosegold transition-colors hover:text-rosegold-deep"
            >
              ← フォームに戻る
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div>
              <label className="mb-2 block font-serif text-xs tracking-[0.2em] text-ink">
                お名前 <span className="text-rosegold">*</span>
              </label>
              <input
                className={field}
                value={values.name}
                onChange={(e) =>
                  setValues({ ...values, name: e.target.value })
                }
                placeholder="山田 花子"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-rosegold-deep">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block font-serif text-xs tracking-[0.2em] text-ink">
                メールアドレス <span className="text-rosegold">*</span>
              </label>
              <input
                type="email"
                className={field}
                value={values.email}
                onChange={(e) =>
                  setValues({ ...values, email: e.target.value })
                }
                placeholder="hanako@example.com"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-rosegold-deep">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block font-serif text-xs tracking-[0.2em] text-ink">
                挙式希望日（任意）
              </label>
              <input
                type="date"
                className={field}
                value={values.date}
                onChange={(e) =>
                  setValues({ ...values, date: e.target.value })
                }
              />
            </div>

            <div>
              <label className="mb-2 block font-serif text-xs tracking-[0.2em] text-ink">
                メッセージ <span className="text-rosegold">*</span>
              </label>
              <textarea
                rows={5}
                className={`${field} resize-none`}
                value={values.message}
                onChange={(e) =>
                  setValues({ ...values, message: e.target.value })
                }
                placeholder="ご希望やご相談内容をお聞かせください。"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rosegold-deep">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-rosegold-deep via-rosegold to-rosegold-light py-4 font-serif text-sm tracking-[0.18em] text-white shadow-[0_12px_30px_-12px_rgba(183,110,121,0.6)] transition-transform duration-500 hover:scale-[1.02]"
            >
              送信する
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
