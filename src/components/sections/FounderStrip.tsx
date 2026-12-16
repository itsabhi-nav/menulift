"use client";

import Image from "next/image";
import Link from "@/components/L";
import { Arrow, Plus } from "../ui";
import { useContent, useLocale, useT } from "@/components/I18n";

const agenda = [
  {
    title: "We go through your kitchen's checklist together",
    detail: "Tell us what you already have ready: your documents, menu and delivery setup.",
    hiDetail: "बताइए कि आपके डॉक्यूमेंट, मेन्यू और डिलीवरी की तैयारी कहाँ तक हुई है।",
  },
  {
    title: "We tell you exactly what is missing, and what to fix first",
    detail: "We’ll help you decide what to tackle first, from paperwork to menu setup.",
    hiDetail: "कागज़ी काम से लेकर मेन्यू सेटअप तक, हम बताएँगे कि पहले किस पर काम करें।",
  },
  {
    title: "You leave with a fixed price and a go-live date",
    detail: "We’ll explain what your plan covers and when we expect your kitchen to go live.",
    hiDetail: "हम बताएँगे कि आपके प्लान में क्या शामिल है और किचन कब तक लाइव हो सकता है।",
  },
];

export function FounderStrip() {
  const t = useT();
  const hi = useLocale() === "hi";
  const { founder, site } = useContent();

  return (
    <section aria-labelledby="founder-call-title" className="bg-paper py-14 text-ink sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid overflow-hidden rounded-[2rem] border border-ink/10 bg-ink text-paper md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:rounded-[2.5rem]">
          <figure className="group relative isolate flex min-h-[290px] items-end overflow-hidden bg-ink-3 p-5 sm:min-h-[360px] sm:p-8 md:min-h-0 lg:p-10">
            {founder.photo ? (
              <Image
                src={founder.photo}
                alt={founder.name}
                fill
                sizes="(min-width: 1360px) 550px, (min-width: 768px) 43vw, 100vw"
                className="object-cover object-[50%_32%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]"
              />
            ) : (
              <div aria-hidden className="absolute inset-0 grid place-items-center bg-gradient-to-br from-ink-3 to-ink font-display text-8xl text-accent">
                {founder.name[0]}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" aria-hidden />
            <figcaption className="relative w-full border-t border-paper/35 pt-4">
              <span className="block font-display text-3xl leading-none sm:text-4xl">{founder.name}</span>
              <span className="mt-2 block text-sm text-paper/80">{founder.role}</span>
            </figcaption>
          </figure>

          <div className="min-w-0 p-5 sm:p-9 lg:p-12 xl:p-14">
            <h2 id="founder-call-title" className="max-w-[18ch] text-[clamp(2rem,4.5vw,4.4rem)] leading-[1.03]">
              {hi ? <>आपकी फ्री कॉल <span className="text-accent">{founder.name}</span> के साथ है।</> : <>Your free call is with <span className="text-accent">{founder.name}.</span></>}
            </h2>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-paper/70 sm:text-base">
              {t("20 minutes, one to one. Whether you are starting a new food business or already cooking at home, you will know your next step.")}
            </p>

            <div className="mt-6 sm:mt-8">
              <h3 className="mb-3 text-base text-paper/80">{hi ? "कॉल पर क्या होगा" : "What we’ll cover"}</h3>
              <ol className="divide-y divide-paper/15 border-y border-paper/15">
                {agenda.map(({ title, detail, hiDetail }, index) => (
                  <li key={title}>
                    <details name="founder-call-agenda" className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 py-2.5 text-[14px] font-medium leading-snug transition-colors hover:text-accent group-open:text-accent sm:text-[15px] [&::-webkit-details-marker]:hidden">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/15 text-xs font-bold text-accent" aria-hidden>{index + 1}</span>
                        <span className="flex-1">{t(title)}</span>
                        <span className="shrink-0 text-accent group-open:rotate-45 motion-safe:transition-transform" aria-hidden><Plus className="h-4 w-4" /></span>
                      </summary>
                      <p className="pb-4 pl-10 text-sm leading-relaxed text-paper/70">{hi ? hiDetail : detail}</p>
                    </details>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 flex flex-col items-stretch gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link href={site.ctaHref} className="group inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-accent px-5 py-2.5 text-center leading-tight text-ink transition-colors hover:bg-accent-deep sm:px-6">
                <span>
                  <span className="block text-[15px] font-bold sm:text-base">{t("Book my free call")}</span>
                  <span className="mt-1 block text-xs font-medium text-ink/75">{t("Free 20-min call · No payment")}</span>
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-accent" aria-hidden>
                  <Arrow className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
                </span>
              </Link>
              <Link href="/about" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-paper/85 underline decoration-paper/35 underline-offset-4 hover:text-accent">
                {hi ? `${founder.name} के बारे में और जानें` : `More about ${founder.name}`}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
