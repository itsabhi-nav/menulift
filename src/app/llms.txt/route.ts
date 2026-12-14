import { normalizedSiteUrl } from "@/lib/seo";

export function GET() {
  const text = `# Menulift

Menulift is an independent India-based service helping home kitchens, cloud kitchens and restaurants prepare for onboarding on Zomato and Swiggy.

Services include document readiness guidance, applications, follow-up, menu setup and pricing review. Menulift is not affiliated with Zomato or Swiggy.

Website: ${normalizedSiteUrl}/
- Zomato onboarding: ${normalizedSiteUrl}/zomato-onboarding
- Swiggy onboarding: ${normalizedSiteUrl}/swiggy-onboarding
- Documents: ${normalizedSiteUrl}/documents-for-zomato-swiggy
- FSSAI guidance: ${normalizedSiteUrl}/fssai-for-cloud-kitchen
- Pricing: ${normalizedSiteUrl}/pricing
- Questions: ${normalizedSiteUrl}/faq
- Free readiness check: ${normalizedSiteUrl}/check
- Book a call: ${normalizedSiteUrl}/book
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
