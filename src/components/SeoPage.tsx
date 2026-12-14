"use client";

import Link from "@/components/L";
import type { SeoDoc } from "@/lib/seo";
import { seoPages, siteUrl, visiblePath } from "@/lib/seo";
import { PageHeader } from "./PageHeader";
import { CtaBand } from "./sections/CtaBand";
import { Check, Arrow } from "./ui";
import { JsonLd } from "./JsonLd";
import { useContent, useLocale, useT } from "@/components/I18n";

const officialSources: Record<string, { href: string; label: string }[]> = {
  "zomato-onboarding": [{ href: "https://www.youtube.com/watch?v=Dz7TYlH_igg", label: "Zomato's restaurant onboarding guide" }],
  "swiggy-onboarding": [{ href: "https://blog.swiggy.com/food/complete-guide-to-partner-with-swiggy/", label: "Swiggy's restaurant partner guide" }],
  "documents-for-zomato-swiggy": [
    { href: "https://www.youtube.com/watch?v=Dz7TYlH_igg", label: "Zomato's restaurant onboarding guide" },
    { href: "https://blog.swiggy.com/food/complete-guide-to-partner-with-swiggy/", label: "Swiggy's restaurant partner guide" },
    { href: "https://foscos.fssai.gov.in/assets/docs/fbo/HowtoapplylicenseforRestaurant.pdf", label: "FSSAI restaurant application guide" },
  ],
  "fssai-for-cloud-kitchen": [{ href: "https://foscos.fssai.gov.in/assets/docs/fbo/HowtoapplylicenseforRestaurant.pdf", label: "FSSAI restaurant application guide" }],
};

export function SeoPage({ doc }: { doc: SeoDoc }) {
  const { site } = useContent();
  const locale = useLocale();
  const t = useT();
  const docContent = locale === "hi" && doc.hi ? doc.hi : doc;
  const faqItems = docContent.faqs;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: t("Home"), item: `${siteUrl}${visiblePath(locale)}` },
                { "@type": "ListItem", position: 2, name: docContent.h1, item: `${siteUrl}/${locale === "hi" ? `hi/${doc.path}` : doc.path}` },
              ],
            },
            {
              "@type": "Service",
              name: docContent.h1,
              serviceType: docContent.h1,
              url: `${siteUrl}/${locale === "hi" ? `hi/${doc.path}` : doc.path}`,
              description: docContent.answer,
              provider: { "@type": "Organization", "@id": `${siteUrl}/#organization` },
              areaServed: { "@type": "Country", name: "India" },
            },
            {
              "@type": "FAQPage",
              mainEntity: faqItems.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <PageHeader title={docContent.h1} sub={docContent.answer} />

      <nav aria-label={locale === "hi" ? "ब्रेडक्रम्ब" : "Breadcrumb"} className="bg-paper px-4 pt-6 text-[14px] text-slate sm:px-8">
        <div className="mx-auto max-w-[1360px]"><Link href="/" className="underline underline-offset-4">{t("Home")}</Link><span aria-hidden="true"> / </span><span aria-current="page">{docContent.h1}</span></div>
      </nav>

      <section className="bg-paper py-12 text-ink sm:py-28">
        <div className="mx-auto grid max-w-[1360px] gap-10 px-4 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-[30px] leading-tight sm:text-[48px]">{locale === "hi" ? "यह कैसे काम करता है" : "How it works"}</h2>
            <ol className="mt-6 space-y-5">
              {docContent.steps.map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-display text-[16px] text-accent">{i + 1}</span>
                  <div>
                    <h3 className="text-[20px] leading-tight">{s.t}</h3>
                    <p className="mt-1 text-[16px] leading-relaxed text-slate">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {docContent.list ? (
            <div className="rounded-[1.75rem] bg-white p-6 sm:p-10">
              <h2 className="text-[26px] leading-tight sm:text-[34px]">{docContent.list.title}</h2>
              <ul className="mt-5 space-y-3">
                {docContent.list.items.map((t) => (
                  <li key={t} className="flex gap-3 text-[16px] leading-snug">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-live text-ink">
                      <Check className="h-3 w-3" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <Link href={site.quizHref} className="mt-7 inline-flex items-center gap-2 font-semibold underline underline-offset-4">
                <span><span className="block">{site.quizLabel}</span><span className="mt-1 block text-[12px] font-medium text-slate">{t("Free 2-minute checklist")}</span></span>
                <Arrow className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="rounded-[1.75rem] bg-ink p-6 text-paper sm:p-10">
              <h2 className="text-[26px] leading-tight sm:text-[34px]">{locale === "hi" ? "पता नहीं कहाँ खड़े हैं?" : "Not sure where you stand?"}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-slate-light">{site.quizHint}</p>
              <Link href={site.quizHref} className="mt-6 inline-flex min-h-14 flex-col items-center justify-center rounded-full bg-accent px-6 py-2 font-semibold leading-tight text-ink">
                <span>{site.quizLabel}</span><span className="mt-1 text-[12px] font-medium text-ink/70">{t("Free 2-minute checklist")}</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {officialSources[doc.path] && <section className="bg-white px-4 pb-12 text-ink sm:px-8 sm:pb-20"><div className="mx-auto max-w-[900px]"><h2 className="text-[22px] font-semibold">{t("Official sources")}</h2><p className="mt-2 text-[15px] text-slate">{t("Check current requirements and fees directly with the relevant platform or authority.")}</p><ul className="mt-4 space-y-2">{officialSources[doc.path].map((source) => <li key={source.href}><a href={source.href} className="font-medium underline underline-offset-4">{t(source.label)} ↗</a></li>)}</ul></div></section>}
      <section className="bg-paper px-4 py-10 text-ink sm:px-8 sm:py-14"><div className="mx-auto max-w-[900px]"><h2 className="text-[22px] font-semibold">{t("Related guides")}</h2><ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">{seoPages.filter((page) => page.path !== doc.path).map((page) => <li key={page.path}><Link href={`/${page.path}`} className="font-medium underline underline-offset-4">{locale === "hi" && page.hi ? page.hi.h1 : page.h1}</Link></li>)}</ul></div></section>

      <section className="bg-white py-12 text-ink sm:py-28">
        <div className="mx-auto max-w-[900px] px-4 sm:px-8">
          <h2 className="text-[30px] leading-tight sm:text-[48px]">{locale === "hi" ? "मालिक कौन-कौन से सवाल पूछते हैं" : "Questions owners ask"}</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {faqItems.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="text-[19px] leading-snug sm:text-[22px]">{f.q}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-slate">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-slate">
            As of November 2026. Menulift is an independent service. Listing on Zomato and Swiggy is free; Menulift charges for its service.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
