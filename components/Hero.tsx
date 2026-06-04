"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import RibbonFlow from "./RibbonFlow";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-16 sm:pt-24">
      {/* 画面を優しく横切るローズゴールドのリボン */}
      <RibbonFlow
        variant="section"
        className="pointer-events-none absolute left-0 top-1/3 h-32 w-full"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        {/* テキスト */}
        <div className="relative z-10 order-2 lg:order-1">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-sm tracking-[0.42em] text-rosegold"
          >
            FEMININE NUANCE
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="mt-6 font-serif text-5xl font-light leading-[1.15] tracking-wide text-ink sm:text-6xl"
          >
            人生最高の
            <br />
            <span className="text-gilt">いちばん美しい</span>
            <br />
            <span className="text-gilt">一日</span>
            を。
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className="mt-8 max-w-md font-mincho text-base leading-loose text-ink-soft"
          >
            シルクのドレスが風に舞うように。
            おふたりだけの物語を、繊細に、優美に。
            幸福感に満ちた瞬間を、
            <br />
            心を込めてプロデュースいたします。
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
            className="mt-12 flex flex-wrap items-center gap-6"
          >
            <Link
              href="/contact"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-rosegold-deep via-rosegold to-rosegold-light px-9 py-3.5 font-serif text-sm tracking-[0.18em] text-white shadow-[0_10px_30px_-12px_rgba(183,110,121,0.6)] transition-transform duration-500 hover:scale-[1.03]"
            >
              ご相談はこちら
            </Link>
            <Link
              href="/works"
              className="group font-serif text-sm tracking-[0.16em] text-ink transition-colors hover:text-rosegold"
            >
              実績を見る
              <span className="ml-2 inline-block transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </div>

        {/* ヒーロー写真：四隅はごくわずかに丸み、ローズゴールドの極細ライン */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative order-1 lg:order-2"
        >
          <div className="relative rounded-[14px] p-[3px]">
            {/* 極細のローズゴールド枠 */}
            <div className="absolute inset-0 rounded-[14px] bg-gradient-to-br from-rosegold-light via-champagne to-rosegold opacity-70" />
            <div className="relative overflow-hidden rounded-[12px]">
              <Image
                src={HERO_IMAGE}
                alt="幸福に満ちた花嫁の笑顔"
                width={1100}
                height={1280}
                priority
                className="h-[clamp(380px,60vh,640px)] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blush-soft/30 to-transparent" />
            </div>
          </div>

          {/* 浮かぶ小さなキャプション */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className="absolute -bottom-6 -left-4 rounded-2xl border border-rosegold/15 bg-milk/85 px-6 py-4 shadow-[0_20px_40px_-24px_rgba(74,63,59,0.4)] backdrop-blur-sm sm:-left-8"
          >
            <p className="font-serif text-2xl text-gilt">320+</p>
            <p className="text-[0.7rem] tracking-[0.2em] text-ink-soft">
              CEREMONIES PRODUCED
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
