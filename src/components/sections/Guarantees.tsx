"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "@/components/L";
import { useT } from "@/components/I18n";
import { Arrow, Section } from "../ui";

export function Guarantees() {
  const t = useT();
  const reduce = useReducedMotion();
  const cards = [
    {
      eyebrow: "Every plan",
      title: "Live in 10 days.",
      body: "If your kitchen isn't live within 10 days of sending complete documents, we keep working at no extra cost until it is.",
      number: "01",
    },
    {
      eyebrow: "10-Day Go-Live Kit · Burnt-Toast Guarantee",
      title: "Not happy? Full refund within 7 days.",
      body: "If the kit feels as useful as burnt toast, message “refund” within 7 days and get every rupee back.",
      number: "03",
    },
    {
      eyebrow: "You Cook, We Launch · Approved or Refunded",
      title: "Not approved? Full refund.",
      body: "If we can't get you approved on at least one of Zomato or Swiggy, you get 100% back.",
      number: "04",
    },
  ];
  const reveal = (delay: number) => ({
    initial: reduce ? false as const : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.55, delay },
  });

  return (
    <Section id="guarantees" tone="deep" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-accent/10 blur-[100px]" aria-hidden />
      <div className="relative">
        <motion.div {...reveal(0)} className="max-w-[780px]">
          <p className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-accent sm:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-accent" />{t("Our promises to you")}
          </p>
          <h2 className="mt-4 max-w-[16ch] text-[40px] leading-[1.04] sm:text-[64px] lg:text-[72px]">{t("Four guarantees, in plain words.")}</h2>
        </motion.div>

        <div className="mt-8 grid gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-2">
          <motion.article {...reveal(0.05)} className="group relative flex min-h-[230px] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 transition-colors duration-500 hover:border-live/35 sm:p-8">
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-live/10 blur-3xl transition-colors group-hover:bg-live/20" aria-hidden />
            <div className="flex items-center justify-between gap-4"><span className="rounded-full border border-live/30 bg-live/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-live">{t(cards[0].eyebrow)}</span><span className="font-display text-[13px] text-white/35">01</span></div>
            <div className="mt-8"><h3 className="text-[30px] leading-[1.08] sm:text-[38px]">{t(cards[0].title)}</h3><p className="mt-3 max-w-[50ch] text-[15px] leading-relaxed text-paper/70 sm:text-[16px]">{t(cards[0].body)}</p></div>
            <div className="relative mt-7 flex items-center gap-2" aria-hidden="true">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-paper/50"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path d="M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13H4V6a1 1 0 0 1 1-1Z" /></svg></span>
              <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10"><motion.div initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeOut" }} className="h-full origin-left rounded-full bg-live" /></div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-live text-ink"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="m5 12 4 4L19 6" /></svg></span>
            </div>
          </motion.article>

          <motion.article {...reveal(0.1)} className="relative overflow-hidden rounded-[1.75rem] bg-accent p-6 text-ink sm:p-8 lg:row-span-2">
            <div className="pointer-events-none absolute -right-16 -top-12 h-52 w-52 rounded-full border border-ink/10" aria-hidden /><div className="pointer-events-none absolute -right-10 -top-6 h-40 w-40 rounded-full border border-ink/10" aria-hidden />
            <div className="relative flex items-start justify-between gap-4"><span className="max-w-[29ch] rounded-full border border-ink/20 bg-ink/5 px-3 py-1.5 text-[11px] font-bold uppercase leading-snug tracking-[0.07em]">{t("60-Day First Lakh Sprint · Keep Cooking Guarantee")}</span><span className="font-display text-[13px] text-ink/50">02</span></div>
            <div className="relative mt-8 flex items-end justify-between gap-3" aria-hidden="true">
              <span className="rounded-full border border-ink/20 bg-white/25 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em]">{t("THE FIRST LAKH")}</span>
              <div className="flex h-14 items-end gap-1.5">{[22, 32, 27, 43, 56].map((height, i) => <motion.span key={height} initial={reduce ? false : { scaleY: 0.2 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }} style={{ height }} className="w-3 origin-bottom rounded-t-full bg-ink/75 sm:w-4" />)}</div>
            </div>
            <p className="relative mt-4 font-display text-[clamp(40px,7vw,76px)] leading-none tracking-[-0.05em]">₹1,00,000<span className="text-ink/40">.</span></p>
            <h3 className="relative mt-2 max-w-[18ch] text-[27px] leading-[1.1] sm:text-[34px]">{t("in sales in your first 60 days.")}</h3>
            <p className="relative mt-5 max-w-[50ch] text-[15px] leading-relaxed text-ink/80 sm:text-[16px]">{t("Cross ₹1,00,000 in gross sales on Zomato and Swiggy within 60 days of going live, or we keep working with you free, weekly calls and all, until you do.")}</p>
            <details className="group relative mt-6 border-t border-ink/20 pt-5">
              <summary className="flex cursor-pointer list-none items-center gap-2 text-[15px] font-bold underline decoration-ink/40 underline-offset-4 [&::-webkit-details-marker]:hidden">{t("See how the guarantee works")} <Arrow className="h-4 w-4 transition-transform group-open:rotate-90" /></summary>
              <div className="mt-3 max-w-[50ch] text-[14px] leading-relaxed text-ink/80"><p>{t("The six conditions are agreed and signed before payment. Ask us about them on your free call.")}</p><Link href="/book" className="mt-2 inline-block font-bold text-ink underline underline-offset-4">{t("Book a free call")}</Link></div>
            </details>
            <p className="relative mt-4 max-w-[52ch] text-[12px] leading-relaxed text-ink/70">{t("Gross sales means delivered orders on the partner dashboards, before commission and deductions. Six simple conditions apply, signed before you pay.")}</p>
          </motion.article>

          <motion.article {...reveal(0.15)} className="group relative flex min-h-[230px] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 transition-colors duration-500 hover:border-accent/35 sm:p-8">
            <div className="flex items-start justify-between gap-4"><span className="max-w-[28ch] text-[11px] font-bold uppercase leading-snug tracking-[0.09em] text-accent">{t(cards[1].eyebrow)}</span><span className="font-display text-[13px] text-white/35">03</span></div>
            <div className="mt-8"><h3 className="text-[28px] leading-[1.08] sm:text-[34px]">{t(cards[1].title)}</h3><p className="mt-3 max-w-[50ch] text-[15px] leading-relaxed text-paper/70 sm:text-[16px]">{t(cards[1].body)}</p></div>
            <div className="mt-7 flex items-center gap-3" aria-hidden="true"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent transition-transform duration-500 group-hover:-rotate-12"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M4 11a8 8 0 1 1 2.4 6M4 5v6h6" /><path d="M9 9h6m-6 3h6m-6-3 5 7" /></svg></span><span className="text-[12px] font-semibold text-paper/45">{t("7 days to decide")}</span></div>
          </motion.article>

          <motion.article {...reveal(0.2)} className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 transition-colors duration-500 hover:border-accent/35 sm:p-8 lg:col-span-2">
            <div className="flex items-start justify-between gap-4"><span className="max-w-[32ch] text-[11px] font-bold uppercase leading-snug tracking-[0.09em] text-accent">{t(cards[2].eyebrow)}</span><span className="font-display text-[13px] text-white/35">04</span></div>
            <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10"><h3 className="text-[28px] leading-[1.08] sm:text-[34px]">{t(cards[2].title)}</h3><p className="max-w-[50ch] text-[15px] leading-relaxed text-paper/70 sm:text-[16px]">{t(cards[2].body)}</p></div>
            <div className="mt-6 flex items-center gap-2" aria-hidden="true"><span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[12px] font-bold text-paper/80">Zomato</span><span className="text-[12px] text-paper/40">{t("or")}</span><span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[12px] font-bold text-paper/80">Swiggy</span><span className="ml-1 grid h-7 w-7 place-items-center rounded-full bg-live/15 text-live transition-transform duration-500 group-hover:scale-110"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="m5 12 4 4L19 6" /></svg></span></div>
          </motion.article>
        </div>
      </div>
    </Section>
  );
}
