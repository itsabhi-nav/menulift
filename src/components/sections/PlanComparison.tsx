import Link from "@/components/L";

const rows = [
  ["Price", "₹4,999", "₹14,999", "₹29,999"],
  ["Who does the work", "You, with a pro checking", "We do it", "We do it, then grow it with you"],
  ["Documents and FSSAI", "Checklist, and we file FSSAI", "Done for you", "Done for you"],
  ["Zomato and Swiggy applications", "Videos and a review call", "Filed and chased by us", "Filed and chased by us"],
  ["Menu priced for profit", "Calculator", "Done for you", "Done for you"],
  ["Photos", "Phone shot list", "Photoshoot direction", "Direction, plus a week-3 makeover"],
  ["Launch offers", "—", "First month, with a spend cap", "60-day offer ladder"],
  ["Support", "4 live group clinics", "30 days, replies within 2 working hours", "60 days, replies within 1 working hour"],
  ["Payout checks", "—", "Day 30", "Day 30 and day 60"],
  ["Weekly growth calls", "—", "—", "8"],
  ["Guarantee", "7-day refund; live in 10 days or we take over", "Live in 10 days; approved or refunded", "Live in 10 days; ₹1 lakh in 60 days"],
  ["Worth, if bought separately", "₹25,489", "₹51,487", "₹1,17,477"],
];

export function PlanComparison() {
  const names = ["10-Day Go-Live Kit", "You Cook, We Launch", "60-Day First Lakh Sprint"];
  const prices = ["₹4,999", "₹14,999", "₹29,999"];
  return (
    <section className="bg-paper pb-16 text-ink sm:pb-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div><p className="inline-flex items-center gap-2 text-sm font-semibold text-slate"><span className="grid h-8 w-8 place-items-center rounded-full bg-accent/20 text-accent-deep" aria-hidden>↔</span> The details, made simple</p><h2 className="mt-4 max-w-[19ch] text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.05]">Compare all three plans <span className="text-slate">side by side.</span></h2></div>
          <p className="flex items-center gap-2 self-start rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-semibold text-slate md:hidden"><span aria-hidden>↔</span> Swipe to compare</p>
        </div>
        <div className="overflow-x-auto rounded-[1.75rem] border border-ink/10 bg-white shadow-[0_20px_65px_-45px_rgba(0,0,0,0.35)]" tabIndex={0} role="region" aria-label="Compare the three plans. Scroll horizontally to see all plans.">
          <table className="w-full min-w-[780px] table-fixed border-separate border-spacing-0 text-left text-sm leading-relaxed">
            <thead><tr className="bg-ink text-paper"><th scope="col" className="sticky left-0 z-10 w-[165px] bg-ink px-4 py-6 align-bottom text-xs font-medium text-paper/55 sm:w-[23%] sm:px-7">What you get</th>{names.map((name, index) => <th scope="col" key={name} className={`px-4 py-6 align-bottom sm:px-6 ${index === 1 ? "bg-ink-3" : ""}`}><span className={`mb-3 block text-[11px] font-semibold ${index === 1 ? "text-accent" : "text-paper/50"}`}>{index === 1 ? "Most chosen" : index === 0 ? "Guided" : "Growth"}</span><span className="block font-display text-base leading-tight sm:text-lg">{name}</span><span className={`mt-2 block font-display text-xl sm:text-2xl ${index === 1 ? "text-accent" : "text-paper"}`}>{prices[index]}</span><span className="mt-1 block text-xs font-normal text-paper/50">one time</span></th>)}</tr></thead>
            <tbody>{rows.map(([label, ...values], i) => <tr key={label} className="group"><th scope="row" className={`sticky left-0 z-10 border-t border-ink/5 px-4 py-4 align-top text-[13px] font-semibold sm:px-7 ${i % 2 ? "bg-paper" : "bg-white"}`}>{label}</th>{values.map((value, index) => <td key={index} className={`border-t border-ink/5 px-4 py-4 align-top text-[13px] sm:px-6 sm:text-sm ${index === 1 ? "bg-accent/[0.09] text-ink" : i % 2 ? "bg-paper text-slate" : "bg-white text-slate"} ${i === 0 || i === rows.length - 1 ? "font-display text-base font-bold text-ink" : ""}`}><span className="flex items-start gap-2">{value !== "—" && i !== 0 && i !== rows.length - 1 && <span className="mt-0.5 shrink-0 text-accent-deep" aria-hidden>✓</span>}<span>{value}</span></span></td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-slate">Need help choosing? <Link href="/book" className="font-semibold text-ink underline decoration-accent underline-offset-4">Talk to us for free</Link>.</p>
      </div>
    </section>
  );
}
