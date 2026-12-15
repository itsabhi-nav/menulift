"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getContent } from "@/lib/i18n-content";
import { translate, type Locale } from "@/lib/i18n";
import { defaultPersonalSettings, type PersonalSettings } from "@/lib/personal-settings";

const Ctx = createContext<Locale>("en");
const PersonalCtx = createContext<PersonalSettings | null>(null);

export function LocaleProvider({ locale, personal, children }: { locale: Locale; personal?: PersonalSettings; children: React.ReactNode }) {
  const [livePersonal, setLivePersonal] = useState<PersonalSettings>(personal ?? defaultPersonalSettings);
  useEffect(() => {
    let active = true;
    let request = 0;
    const refresh = () => {
      const current = ++request;
      fetch("/api/site/settings", { cache: "no-store" })
        .then((response) => (response.ok ? response.json() : null))
        .then((settings: PersonalSettings | null) => {
          if (active && current === request && settings) setLivePersonal(settings);
        })
        .catch(() => undefined);
    };
    const onVisible = () => { if (document.visibilityState === "visible") refresh(); };
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return (
    <PersonalCtx.Provider value={livePersonal}>
      <Ctx.Provider value={locale}>{children}</Ctx.Provider>
    </PersonalCtx.Provider>
  );
}

export const useLocale = () => useContext(Ctx);
export const usePersonalSettings = () => useContext(PersonalCtx);

/** The site content (copy, plans, FAQs, quiz) in the current language. */
export function useContent() {
  const locale = useLocale();
  const personal = useContext(PersonalCtx);
  return useMemo(() => {
    const content = getContent(locale);
    if (!personal) return content;
    const founderName = personal.founderName || "Menulift team";
    const steps = content.steps.map((step, index) =>
      index === 0 ? { ...step, who: locale === "hi" ? `आप और ${founderName}` : `You and ${founderName}` } : step,
    );
    return {
      ...content,
      steps,
      site: {
        ...content.site,
        whatsappNumber: personal.whatsappNumber,
        whatsappMessage: content.site.whatsappMessage,
        email: personal.email,
        phoneDisplay: personal.phoneDisplay,
      },
      founder: {
        ...content.founder,
        name: founderName,
        role: personal.founderRole,
        photo: personal.founderPhoto,
        linkedin: personal.linkedin,
      },
    };
  }, [locale, personal]);
}

/** Translate a UI string. The English text is the key; unknown strings stay English. */
export function useT() {
  const locale = useLocale();
  return useCallback((s: string) => translate(locale, s), [locale]);
}
