import type { Metadata } from "next";
import { translate, type Locale } from "@/lib/i18n";
import { PageHeader } from "@/components/PageHeader";
import { PricingPlans, PayoutGuard } from "@/components/sections/PricingPlans";
import { FreeChecks } from "@/components/sections/FreeChecks";
import { PlanComparison } from "@/components/sections/PlanComparison";
import { Guarantees } from "@/components/sections/Guarantees";
import { Compare } from "@/components/sections/Compare";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata({
    lang: lang === "hi" ? "hi" : "en",
    path: "pricing",
    title: "Zomato and Swiggy Onboarding Pricing | Menulift",
    description: "Compare Menulift onboarding options for Zomato and Swiggy, with a free call and clear pricing.",
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = (s: string) => translate(lang as Locale, s);
  return (
    <>
      <PageHeader
        title={t("Simple pricing, no surprises")}
        sub={t("Menulift charges for the help you choose. Platform fees and terms may vary.")}
        video="15875"
      />
      <PricingPlans />
      <PlanComparison />
      <Guarantees />
      <PayoutGuard />
      <FreeChecks />
      <Compare />
      <CtaBand />
    </>
  );
}
