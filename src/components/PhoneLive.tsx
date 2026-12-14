"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PhoneShell } from "./PhoneShell";
import { useT } from "@/components/I18n";

const dishes = [
  { name: "Paneer butter masala", description: "Creamy tomato gravy, soft paneer", price: "₹249", image: "/photos/paneer-menu.jpg" },
  { name: "Chole bhature", description: "Spiced chole and fluffy bhature", price: "₹189", image: "/photos/chole-menu.jpg" },
  { name: "Rajma chawal", description: "Slow-cooked rajma with steamed rice", price: "₹169", image: "/photos/rajma-menu.jpg" },
];

export function PhoneLive() {
  const t = useT();
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setStep((current) => (current + 1) % 7), 2000);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const selected = step >= 3;
  const confirmed = step >= 5;

  return (
    <PhoneShell label={t("Example animation of a customer browsing a menu and placing an order")}>
      <div className="relative h-[455px] overflow-hidden bg-white text-left">
        <div className="relative z-10 flex items-center justify-between bg-white px-4 pb-2 pt-3">
          <span className="text-[15px] font-bold text-[#e23744]">zomato</span>
          <span className="text-[10px] font-semibold text-slate">{t("Explore menu")}</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 top-[42px] overflow-hidden">
          <motion.div animate={{ y: !reduce && step >= 2 ? -118 : 0 }} transition={{ duration: 1.1, ease: "easeInOut" }}>
            <div className="h-[92px] bg-cover bg-center" style={{ backgroundImage: "linear-gradient(0deg, rgba(0,0,0,.2), transparent), url('/photos/paneer-menu.jpg')" }} />
            <div className="px-4 pt-3">
              <div className="flex items-start justify-between gap-2"><div><h3 className="font-display text-[21px] leading-none">{t("Delhi Rasoi")}</h3><p className="mt-1 text-[10px] text-slate">{t("North Indian · Homestyle food")}</p></div><span className="rounded-md bg-emerald-700 px-2 py-1 text-[10px] font-bold text-white">{t("OPEN")}</span></div>
              <p className="mt-3 rounded-lg bg-[#f8f5f0] px-2.5 py-2 text-[10px] font-semibold text-[#8c6224]">✦ {t("Freshly made, just for you")}</p>
              <div className="mt-4 flex items-center justify-between border-b border-black/10 pb-2"><p className="text-[13px] font-bold">{t("Recommended for you")}</p><span className="text-[10px] text-slate">{t("3 items")}</span></div>
              {dishes.map((dish, index) => (
                <div key={dish.name} className="flex min-h-[108px] items-start justify-between gap-2 border-b border-black/10 py-3">
                  <div className="min-w-0 flex-1"><span className="mb-1 block h-3 w-3 border border-emerald-700 p-[2px]"><span className="block h-full w-full rounded-full bg-emerald-700" /></span><p className="text-[12px] font-bold leading-tight">{t(dish.name)}</p><p className="mt-1 text-[11px] font-semibold">{dish.price}</p><p className="mt-1 text-[10px] leading-snug text-slate">{t(dish.description)}</p></div>
                  <div className="relative w-[84px] shrink-0 pb-3"><div className="h-[68px] rounded-xl bg-cover bg-center" style={{ backgroundImage: `url('${dish.image}')` }} /><span className={`absolute bottom-0 left-2 right-2 rounded-md border border-black/10 bg-white py-1 text-center text-[10px] font-bold shadow-sm ${index === 1 && selected ? "text-emerald-700" : "text-[#e23744]"}`}>{index === 1 && selected ? "−  1  +" : t("ADD +")}</span></div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        <AnimatePresence>
          {selected && !confirmed && <motion.div initial={reduce ? false : { y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between rounded-xl bg-[#e23744] px-3.5 py-3 text-white shadow-lg"><span><span className="block text-[10px] font-bold">{t("1 item added")}</span><span className="text-[10px] text-white/80">₹189 {t("plus taxes")}</span></span><span className="text-[11px] font-bold">{step === 4 ? t("Placing order...") : t("View cart →")}</span></motion.div>}
          {confirmed && <motion.div initial={reduce ? false : { opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white px-6 text-center"><motion.span initial={reduce ? false : { scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 250 }} className="grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-[32px] text-emerald-700">✓</motion.span><p className="mt-4 font-display text-[23px] leading-tight">{t("Order placed!")}</p><p className="mt-2 text-[12px] leading-relaxed text-slate">{t("Delhi Rasoi is getting your food ready.")}</p><span className="mt-5 rounded-full bg-emerald-50 px-4 py-2 text-[11px] font-bold text-emerald-700">{t("On its way to the kitchen")}</span><p className="mt-7 text-[10px] text-slate">{t("Illustrative order")}</p></motion.div>}
        </AnimatePresence>
      </div>
    </PhoneShell>
  );
}
