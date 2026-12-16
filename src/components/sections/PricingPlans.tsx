"use client";

import { useState } from "react";
import Link from "@/components/L";

const plans = [
  { eyebrow: "You do it, a pro checks it", name: "10-Day Go-Live Kit", desc: "Live on Zomato and Swiggy within 10 days of sending your documents, with a pro checking every step.", price: "₹4,999", value: "₹25,489", items: [["Right-First-Time Document Kit", "Checklist for your kitchen type, with sample forms", "₹2,999"], ["Click-by-Click Application Videos", "Both apps, every field, in Hindi and English", "₹2,999"], ["Pre-Submit Review Call", "30 minutes, one to one, before you submit", "₹2,500"]], bonusValue: "₹16,991", bonuses: [["Licence Filed For You", "We file your FSSAI Basic Registration, if eligible", "₹1,999"], ["24-Hour Document Check", "Send photos on WhatsApp, checked within 24 hours", "₹2,499"], ["Profit-First Menu Calculator", "The price that still earns after commission", "₹2,999"], ["Bestseller Menu Blueprint", "How to pick 12–20 dishes, combos and add-ons", "₹1,999"], ["Phone Photo Shot List", "Plus fill-in description templates", "₹1,499"], ["Saturday Kitchen Clinic", "Four live group Q&As on Zoom", "₹1,999"], ["Spill-Proof Packaging Guide", "With a list of suppliers", "₹999"], ["First Review Rescue Scripts", "Ready replies for reviews and complaints", "₹999"], ["Day-7 Listing Health Check", "A video audit of your live listing, with 5 fixes", "₹1,999"]], guarantees: ["Burnt-Toast Guarantee. Not happy within 7 days? Message “refund” and get every rupee back.", "Live or We Take Over. Not live within 10 days of sending complete documents? We finish it for you, free."], scarcity: "10 review calls a week. When they're full, new kits start the following week.", cta: "Guide me, I'll do it", note: "Upgrade within 30 days and your ₹4,999 counts in full toward You Cook, We Launch." },
  { eyebrow: "We do it all, you keep cooking", name: "You Cook, We Launch", desc: "Live in about 7 days without touching a form, with every dish priced to make money.", price: "₹14,999", value: "₹51,487", items: [["Paperwork Handled", "Every document checked; FSSAI filed if needed", "₹4,999"], ["Approval Autopilot", "Both apps filed, every query and rejection chased", "₹5,999"], ["Profit-First Menu Pricing", "Every dish priced to earn after commission", "₹7,999"], ["Menu Build and Upload", "Categories, combos, add-ons and descriptions", "₹4,999"]], bonusValue: "₹27,491", bonuses: [["Photoshoot Direction", "A guided shoot, and we pick the hero shots", "₹3,999"], ["Launch Offers with a Spend Cap", "First-month offers with a weekly limit you agree", "₹2,999"], ["Kitchen Settings Setup", "Prep time, delivery radius, timings, availability", "₹1,999"], ["30-Day WhatsApp Hotline", "Replies within 2 working hours", "₹4,999"], ["5-Star Start Kit", "Bag insert, packaging guide, review replies", "₹1,999"], ["Day-30 Payout Check", "Your first month's payouts, line by line", "₹4,999"], ["POC Pressure Scripts", "What to say when ads are pushed on you", "₹1,999"], ["Daily Profit Tracker", "Orders, payout and food cost in; profit out", "₹1,499"], ["Toing Listing", "Listed on Toing too, where it operates", "₹2,999"]], guarantees: ["Live in 10 Days or We Work Free. Live within 10 days of complete documents, or we keep working at no extra cost.", "Approved or Refunded. If we can't get you approved on at least one of Zomato or Swiggy, you get 100% back."], scarcity: "We start 5 new kitchens a week, so every file gets checked properly.", cta: "Do it all for me", note: "Prefer to split it? Pay in two parts of ₹7,999.", featured: true },
  { eyebrow: "For kitchens that need orders fast", badge: "₹1 lakh sales guarantee", name: "60-Day First Lakh Sprint", desc: "₹1,00,000 in sales on Zomato and Swiggy within 60 days of going live, from a menu that makes money on every order.", price: "₹29,999", split: "or ₹14,999 now + ₹15,000 only after you cross ₹1 lakh", value: "₹1,17,477", items: [["8 Weekly Growth Calls", "30 minutes a week: we read your numbers and fix one thing", "₹16,000"], ["60-Day Offer Ladder", "Week-by-week offers with a spend cap", "₹4,999"], ["Ranking Fix List, done for you", "Availability, prep time, menu score, ratings", "₹4,999"]], bonusValue: "₹91,479", bonuses: [["The whole You Cook, We Launch plan", "Paperwork, approvals, pricing, upload and its 9 bonuses", "₹51,487"], ["Hero Dish Makeover", "Top 10 photos and descriptions redone in week 3", "₹3,999"], ["Day-60 Payout and Take-Rate Review", "A second audit, disputes raised with evidence", "₹4,999"], ["Rating Shield", "A reply drafted for every review for 60 days", "₹4,999"], ["Ads Guardrails", "If you run ads, budgets set and returns checked weekly", "₹4,999"], ["Priority WhatsApp Line", "60 days, replies within 1 working hour", "₹4,999"], ["Repeat Order Engine", "Bag insert and repeat-customer offers", "₹2,999"], ["Second Brand Blueprint", "Launch a second delivery brand from the same kitchen", "₹7,999"], ["Priti's Day-7 Personal Audit", "The founder reviews your live listing", "₹4,999"]], guarantees: ["Keep Cooking Guarantee. Cross ₹1,00,000 in 60 days, or we keep working with you free until you do.", "Live in 10 Days or We Work Free. On this plan too."], scarcity: "6 Sprint kitchens a month, because each one gets 8 weekly calls.", cta: "Get me to ₹1 lakh in sales", note: "Sales counted from your go-live date. Terms signed before you pay." },
];

function ShieldIcon() { return <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>; }
function GiftIcon() { return <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 8h18v4H3zM5 12v8h14v-8M12 8v12M12 8C8 8 7 7 7 5a2 2 0 0 1 4-1l1 4Zm0 0c4 0 5-1 5-3a2 2 0 0 0-4-1l-1 4Z"/></svg>; }
function PlanIcon({ index }: { index: number }) { return <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{index === 0 ? <><path d="M7 3h8l4 4v14H7zM15 3v5h4"/><path d="m10 14 2 2 4-4"/></> : index === 1 ? <><path d="M4 11h16l-2 9H6l-2-9ZM8 11V8a4 4 0 0 1 8 0v3"/><path d="m9 15 2 2 4-4"/></> : <><path d="M4 20h16M6 16l4-4 3 2 5-7"/><path d="M14 7h4v4"/></>}</svg>; }

function Items({ items, compact = false }: { items: string[][]; compact?: boolean }) {
  return (
    <ul className={compact ? "grid grid-cols-2 gap-x-3 gap-y-2" : "divide-y divide-current/10"}>
      {items.map(([name, description, price]) => (
        <li key={name} className={compact ? "min-w-0 rounded-xl bg-current/[0.035] px-2.5 py-2.5" : "flex items-start justify-between gap-3 py-2.5"}>
          <div className="min-w-0">
            <p className={compact ? "text-[13px] font-semibold leading-snug" : "text-[14px] font-semibold leading-snug"}>{name}</p>
            <p className={compact ? "mt-1 text-[12px] leading-snug opacity-65" : "mt-0.5 text-[13px] leading-snug opacity-65"}>{description}</p>
          </div>
          <span className={compact ? "mt-1 block text-[12px] font-semibold tabular-nums opacity-70" : "shrink-0 pt-0.5 text-[13px] font-semibold tabular-nums opacity-70"}>{price}</span>
        </li>
      ))}
    </ul>
  );
}

export function PricingPlans() {
  const [selected, setSelected] = useState(1);
  return (
    <section id="plans" className="bg-paper py-16 text-ink sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <p className="text-sm font-semibold text-slate">Plans for every kitchen</p>
            <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2.4rem,5.3vw,4.8rem)] leading-[1.03] tracking-[-0.04em]">Pick your plan.<br /><span className="text-slate">Every one guaranteed.</span></h2>
          </div>
          <p className="max-w-[32ch] text-[15px] leading-relaxed text-slate sm:text-base lg:pb-1">Not sure which one fits? Start with the free call and we will recommend one.</p>
        </div>
        <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-ink sm:mt-12"><span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-ink" aria-hidden>↓</span><span>Choose a plan to see what’s included</span></div>
        <div className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-3" role="group" aria-label="Choose a plan">
          {plans.map((plan, index) => {
            const active = selected === index;
            return <button key={plan.name} type="button" onClick={() => setSelected(index)} aria-pressed={active} aria-controls="selected-plan-details" className={`group relative flex min-h-[104px] w-full items-center gap-3 overflow-hidden rounded-[1.25rem] border-2 p-4 text-left transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:min-h-[170px] sm:items-start sm:p-5 ${active ? "border-accent bg-ink text-paper shadow-[0_12px_30px_-16px_rgba(0,0,0,0.5)]" : "border-transparent bg-white text-ink shadow-sm hover:-translate-y-1 hover:border-accent/70 hover:shadow-lg"}`}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${active ? "bg-accent text-ink" : "bg-paper-2 text-ink"}`} aria-hidden><PlanIcon index={index} /></span>
              <span className="min-w-0 flex-1"><span className={`block text-[11px] font-semibold sm:text-xs ${active ? "text-accent" : "text-slate"}`}>{index === 1 ? "Most chosen" : plan.eyebrow}</span><span className="mt-1 block font-display text-[17px] leading-tight sm:text-xl">{plan.name}</span><span className="mt-1.5 block font-display text-lg leading-none sm:mt-3 sm:text-2xl">{plan.price}</span><span className={`mt-2 hidden text-xs font-semibold sm:block ${active ? "text-accent" : "text-slate group-hover:text-ink"}`}>{active ? "Currently viewing" : "View plan details →"}</span></span>
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 sm:absolute sm:right-5 sm:top-5 ${active ? "border-accent bg-accent text-ink" : "border-slate/35 text-transparent group-hover:border-accent"}`} aria-hidden>{active ? "✓" : "✓"}</span>
            </button>;
          })}
        </div>
        {plans.map((p, index) => selected === index && <article id="selected-plan-details" key={p.name} className="mt-4 overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_24px_80px_-55px_rgba(0,0,0,0.4)]">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
            <div className="bg-ink p-6 text-paper sm:p-9 lg:p-10">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/15 text-accent"><PlanIcon index={index} /></span>
              <p className="mt-5 text-sm text-accent">{p.eyebrow}</p><h3 className="mt-2 text-[30px] leading-tight sm:text-[38px]">{p.name}</h3>
              <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-paper/70">{p.desc}</p>
              <p className="mt-7 font-display text-5xl tracking-tight">{p.price}<span className="ml-2 text-sm font-normal text-paper/55">one time</span></p>
              {p.split && <p className="mt-3 text-sm text-paper/65">{p.split}</p>}
              <p className="mt-4 text-sm text-paper/65">Everything inside is worth <strong className="text-accent">{p.value}</strong> if bought separately</p>
              <Link href="/book" className="mt-7 flex min-h-16 flex-col items-center justify-center rounded-full bg-accent px-5 py-3 text-center font-bold text-ink transition-transform hover:-translate-y-1"><span>{p.cta}</span><span className="mt-0.5 text-xs font-medium">Starts with a free 20-min call</span></Link>
              <p className="mt-4 text-xs leading-relaxed text-paper/55">{p.scarcity}</p><p className="mt-3 text-xs leading-relaxed text-paper/55">{p.note}</p>
              <div className="mt-6 rounded-2xl border border-live/30 bg-live/10 p-4"><div className="mb-3 flex items-center gap-2 text-sm font-bold text-live"><ShieldIcon /> Your guarantees</div>{p.guarantees.map(g => <p key={g} className="mt-2 text-[13px] leading-relaxed text-paper/80">{g}</p>)}{p.badge && <Link href="/terms" className="mt-3 inline-block text-sm text-accent underline">How the ₹1 lakh guarantee works</Link>}</div>
            </div>
            <div className="p-6 text-ink sm:p-9 lg:p-10"><p className="text-sm font-semibold text-slate">What’s included</p><Items items={p.items} /><div className="mt-6 border-t border-ink/10 pt-5"><div className="mb-4 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/20 text-accent-deep"><GiftIcon /></span><div><p className="font-display text-xl">9 bonuses included</p><p className="text-xs text-slate">Worth {p.bonusValue}</p></div></div><Items items={p.bonuses} compact /></div></div>
          </div>
        </article>)}
      </div>
    </section>
  );
}

export function PayoutGuard() {
  return (
    <section className="relative isolate bg-paper px-4 pb-4 pt-16 sm:px-8 sm:pb-6 sm:pt-24 lg:pt-28">
      <div className="relative mx-auto overflow-hidden rounded-[2rem] bg-ink px-6 py-10 text-paper sm:px-12 sm:py-16 lg:grid lg:max-w-[1360px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/10 blur-[90px]" aria-hidden />
        <div className="relative">
          <p className="text-sm font-medium text-accent">For kitchens already on Zomato, Swiggy or Toing</p>
          <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.2rem,4.2vw,4rem)] leading-[1.06] tracking-[-0.04em]">Already live? Payout Guard keeps your money where it belongs.</h2>
          <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-paper/70 sm:text-base">Orders come in and the payout still shrinks? Start with a free Payout Leak Check. Share 90 days of statements, no passwords needed, and get a one-page report within 48 hours.</p>
          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center"><Link href="/book" className="flex min-h-16 w-full flex-col items-center justify-center rounded-full bg-accent px-7 py-3 text-center text-[15px] font-bold text-ink sm:w-auto"><span>Find where my payout is going</span><span className="mt-0.5 text-xs font-medium text-ink/70">Free check · report in 48 hours</span></Link><a href="#payout-includes" className="text-sm font-semibold text-accent underline underline-offset-4">See what the check covers</a></div>
        </div>
        <div id="payout-includes" className="relative mt-10 border-t border-white/15 pt-8 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <p className="text-sm font-medium text-accent">Payout Guard, our monthly plan</p>
          <ul className="mt-4 divide-y divide-white/10">{["Payouts checked every week", "Disputes raised with evidence", "Ads and offers run with your sign-off", "Menu, pricing and listing photos", "Ratings and reviews", "A monthly report, in rupees"].map(item => <li className="flex gap-3 py-4 text-[15px] text-paper/85" key={item}><span className="text-accent">✓</span>{item}</li>)}</ul>
          <p className="mt-5 text-sm text-paper/55">Price shared after your free check.</p>
        </div>
      </div>
    </section>
  );
}
