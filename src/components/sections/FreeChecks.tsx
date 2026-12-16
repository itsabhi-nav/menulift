"use client";

import Link from "@/components/L";
import { useContent } from "@/components/I18n";

const checks = [
  { group: "Starting out", title: "Kitchen Readiness Check", meta: "2 minutes", text: "Find out which documents you're missing and what your kitchen needs to get ready to go live.", cta: "Check my kitchen", hint: "Free · takes 2 minutes", icon: "check", href: "/check" },
  { group: "Starting out", title: "Menu Profit Check", meta: "Back in 48 hours · 10 menus a week", text: "Send your menu and prices. You'll see which dishes lose money after commission, GST and packaging, and what to charge instead.", cta: "Check my menu’s profit", hint: "Send your menu on WhatsApp", icon: "menu", message: "Hi Menulift, I would like a free Menu Profit Check. Can I share my menu and prices?" },
  { group: "Already live", title: "Payout Leak Check", meta: "Report in 48 hours · 10 a week", text: "Share 90 days of payout statements. See where your money went, in rupees, and what can be claimed back.", cta: "Find where my payout is going", hint: "No passwords needed", icon: "payout", message: "Hi Menulift, I would like a free Payout Leak Check. How can I share my statements securely?" },
  { group: "Already live", title: "Listing Teardown", meta: "3-minute video · 5 a day", text: "We record your Zomato or Swiggy listing on screen and show five fixes that are costing you orders.", cta: "Send me my teardown", hint: "Share your outlet name on WhatsApp", icon: "listing", message: "Hi Menulift, I would like a free listing teardown. I can share my outlet name." },
];

function CheckIcon({ type }: { type: string }) {
  return <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{type === "check" ? <><path d="M8 4h8M8 2v4m8-4v4M5 6h14v15H5z"/><path d="m8 14 2 2 5-5"/></> : type === "menu" ? <><path d="M5 3h14v18H5zM8 7h8M8 11h8M8 15h3"/><path d="m14 16 2 2 3-4"/></> : type === "payout" ? <><path d="M4 6h16v13H4zM4 9h16M7 15h3"/><circle cx="16" cy="14" r="2"/></> : <><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16m-12 4h4m-4 3h8"/></>}</svg>;
}

export function FreeChecks() {
  const { site } = useContent();
  const button = "inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-bold leading-tight text-paper transition-colors hover:bg-ink-3";
  return (
    <section className="bg-paper pb-12 pt-5 text-ink sm:pb-20 sm:pt-8">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="max-w-3xl"><p className="text-sm font-semibold text-slate">A little help, on us</p><h2 className="mt-2 text-[clamp(2rem,4vw,3.8rem)] leading-[1.06]">Not ready yet? <span className="text-slate">Start with something free.</span></h2><p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-slate sm:text-base">Each one helps solve a problem and shows you what to fix next. No payment, no obligation.</p></div>
        <div className="mt-6 grid gap-3 sm:mt-8 md:grid-cols-2 xl:grid-cols-4">
          {checks.map(c => <article key={c.title} className="flex min-w-0 flex-col rounded-[1.35rem] border border-ink/10 bg-white p-4 transition-shadow hover:shadow-lg sm:p-5">
            <div className="flex items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/20 text-ink"><CheckIcon type={c.icon}/></span><div className="min-w-0 flex-1"><p className="text-[11px] font-semibold text-slate">{c.group} · {c.meta}</p><h3 className="mt-0.5 font-display text-[19px] leading-tight">{c.title}</h3></div><span className="shrink-0 rounded-full bg-live/15 px-2.5 py-1 text-[11px] font-bold">Free</span></div>
            <p className="mt-3 flex-1 text-[13px] leading-relaxed text-slate sm:text-sm">{c.text}</p>
            <div className="mt-4">{c.href ? <Link href={c.href} className={button}>{c.cta}<span aria-hidden>↗</span></Link> : site.whatsappNumber ? <a href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(c.message || "")}`} target="_blank" rel="noopener noreferrer" className={button}>{c.cta}<span aria-hidden>↗</span></a> : <Link href="/book" className={button}>{c.cta}</Link>}<p className="mt-1.5 text-[11px] text-slate">{c.hint}</p></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
