"use client";

import { useEffect, useRef } from "react";
import Link from "@/components/L";
import { markReady } from "@/lib/ready";
import { PhoneLive } from "./PhoneLive";
import { HeroProgress } from "./HeroProgress";
import { LoopVideo } from "./LoopVideo";
import { useContent, useT } from "@/components/I18n";

export function Hero() {
  const t = useT();
  const { hero, site } = useContent();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    markReady();
  }, []);

  return (
    <section ref={root} data-hero className="relative isolate overflow-hidden bg-deep text-paper" aria-labelledby="hero-title">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0">
          <LoopVideo id="woman-indian-kitchen" eager rate={0.85} className="object-[50%_50%] opacity-80" />
        </div>
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 75% 60% at 50% 45%, rgb(0 0 0 / 0.7), transparent 80%)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/50 to-black/90" />
        <div
          className="absolute inset-x-0 bottom-0 h-[70%]"
          style={{ background: "radial-gradient(ellipse 60% 70% at 50% 100%, rgb(240 180 76 / 0.22), transparent 70%)" }}
        />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-5 pb-14 pt-8 text-center sm:px-8 sm:pb-0 sm:pt-24 lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:gap-10 lg:py-16 lg:text-left xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-16">
        <div className="h-copy">
          <p className="h-rise mx-auto mb-6 inline-flex max-w-[340px] items-center justify-center gap-2.5 rounded-2xl border border-emerald-400/35 bg-emerald-950/65 px-4 py-2.5 text-left text-[12px] font-semibold leading-snug text-emerald-100 shadow-[0_8px_32px_rgba(0,0,0,0.16)] backdrop-blur-sm sm:mb-8 sm:max-w-none sm:rounded-full sm:py-2 sm:text-[14px] lg:mx-0 lg:mb-6 lg:text-[12px] xl:text-[13px]">
            <svg className="h-5 w-5 shrink-0 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span>{t("Go-live guarantee: live in 7 days, or we keep working at no extra cost")}</span>
          </p>
          <h1
            id="hero-title"
            className="h-rise mx-auto max-w-[15ch] text-[clamp(2.1rem,9vw,2.75rem)] leading-[1.08] tracking-[-0.045em] sm:max-w-[18ch] sm:text-[84px] sm:leading-[1.03] lg:mx-0 lg:text-[clamp(3.5rem,5.3vw,5rem)]"
          >
            {t("From your kitchen to Zomato and Swiggy")}
            <span className="mt-3 block text-[0.8em] leading-[1.12] text-accent sm:text-[0.74em] sm:leading-[1.08]">{t("in about 7 days.")}</span>
          </h1>

          <p className="h-rise mx-auto mt-4 max-w-[34ch] text-[15px] leading-relaxed text-paper/80 sm:mt-7 sm:max-w-[44ch] sm:text-[22px] lg:mx-0 lg:mt-5 lg:text-[19px]">
            {t("We handle your FSSAI, documents, applications and menu, so your kitchen takes its first orders without the wait.")}
          </p>

          <div className="h-rise mx-auto mt-7 flex max-w-[300px] flex-col items-stretch justify-center gap-2.5 sm:mt-9 sm:max-w-none sm:flex-row sm:items-center sm:gap-3 lg:mx-0 lg:mt-7 lg:justify-start">
            <Link
              href={site.ctaHref}
              className="inline-flex min-h-[56px] w-full flex-col items-center justify-center rounded-full bg-accent px-4 py-2 text-[14px] font-semibold leading-tight text-ink shadow-[0_10px_32px_-12px_rgba(240,180,76,0.6)] transition-[transform,background-color,box-shadow] hover:-translate-y-0.5 hover:bg-accent-deep hover:shadow-[0_14px_36px_-12px_rgba(240,180,76,0.7)] sm:min-h-[68px] sm:w-auto sm:max-w-[320px] sm:px-8 sm:py-3 sm:text-[17px] lg:px-5 lg:text-[15px] xl:px-7"
            >
              <span>{t("Start my food business")}</span>
              <span className="mt-0.5 text-[11px] font-medium text-ink/75 sm:mt-1 sm:text-[13px]">{t("Free 20-min call · No payment")}</span>
            </Link>
            <Link href={site.quizHref} className="inline-flex min-h-[56px] w-full flex-col items-center justify-center rounded-full bg-paper px-4 py-2 text-[14px] font-semibold leading-tight text-ink shadow-lg shadow-black/15 transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-white sm:min-h-[68px] sm:w-auto sm:max-w-[360px] sm:px-7 sm:py-3 sm:text-[17px] lg:px-5 lg:text-[15px] xl:px-7">
              <span>{t("Show me what my kitchen needs")}</span>
              <span className="mt-0.5 text-[11px] font-medium text-ink/70 sm:mt-1 sm:text-[13px]">{t("Free 2-minute checklist")}</span>
            </Link>
          </div>
          <p className="h-rise mx-auto mt-4 max-w-[32ch] text-[13px] leading-relaxed text-paper/70 sm:mt-5 sm:max-w-none sm:text-[14px] lg:mx-0">{t("Talk in Hindi or English · We reply on WhatsApp the same day")}</p>
          <p className="h-rise mx-auto mt-5 max-w-[34ch] border-t border-white/15 pt-5 text-[13px] leading-relaxed text-accent sm:mt-4 sm:max-w-none sm:border-0 sm:pt-0 sm:text-[15px] lg:mx-0">
            <Link href={site.ctaHref} className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
              {t("Already live, but the payout feels too small? Get my free payout check →")}
            </Link>
          </p>

          <dl className="h-rise mx-auto mt-8 grid max-w-[560px] grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-7 sm:mt-12 sm:border-0 sm:pt-0 lg:mx-0 lg:mt-9 lg:border-t lg:border-white/15 lg:pt-6">
            {hero.proof.map((p) => (
              <div key={p.label} className="px-2 sm:px-6 lg:first:pl-0">
                <dd className="font-display text-[26px] leading-none tracking-tight sm:text-[40px] lg:text-[34px]">{p.value}</dd>
                <dt className="mt-1.5 text-[12px] leading-tight text-paper/60 sm:text-[14px]">{p.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="h-rise mt-10 sm:hidden">
          <PhoneLive />
        </div>
        <div className="h-rise mt-8 sm:hidden">
          <HeroProgress />
        </div>

        <div className="h-phone relative mx-auto mt-14 hidden h-[590px] sm:block lg:my-0 lg:h-auto lg:w-full lg:-translate-y-6">
          <div className="relative origin-top sm:scale-[1.1] lg:origin-center lg:scale-100 xl:scale-105">
            <PhoneLive />
          </div>
        </div>
      </div>
    </section>
  );
}
