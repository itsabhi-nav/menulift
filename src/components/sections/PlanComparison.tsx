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
  return (
    <section className="bg-paper px-4 pb-16 text-ink sm:px-8 sm:pb-28">
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div><p className="text-sm font-semibold text-slate">The details, made simple</p><h2 className="mt-3 max-w-[19ch] text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.05]">Compare all three plans side by side.</h2></div>
          <p className="text-sm text-slate md:hidden">Swipe across to see every plan →</p>
        </div>
        <div className="overflow-x-auto rounded-[1.75rem] border border-ink/10 bg-white shadow-[0_18px_60px_-45px_rgba(0,0,0,0.3)]" tabIndex={0} role="region" aria-label="Compare the three plans">
          <table className="w-full min-w-[790px] table-fixed border-collapse text-left text-sm leading-relaxed">
            <thead><tr className="bg-ink text-paper"><th scope="col" className="w-[23%] px-5 py-6 text-sm font-medium text-paper/60 sm:px-7">What you get</th>{["10-Day Go-Live Kit", "You Cook, We Launch", "60-Day First Lakh Sprint"].map((name, index) => <th scope="col" key={name} className={`px-5 py-6 font-display text-base sm:px-6 sm:text-lg ${index === 1 ? "text-accent" : ""}`}>{name}</th>)}</tr></thead>
            <tbody>{rows.map(([label, ...values], i) => <tr key={label} className={i % 2 ? "bg-paper/70" : "bg-white"}><th scope="row" className="border-t border-ink/5 px-5 py-4 font-semibold sm:px-7">{label}</th>{values.map((value, index) => <td key={index} className={`border-t border-ink/5 px-5 py-4 align-top sm:px-6 ${index === 1 ? "bg-accent/[0.08] text-ink" : "text-slate"} ${i === 0 ? "font-display text-lg font-bold text-ink" : ""}`}>{value}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
