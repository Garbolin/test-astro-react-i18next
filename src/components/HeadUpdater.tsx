"use client";

import { useEffect } from "react";
import { useLanguages } from "../hooks/useLanguages";

export default function HeadUpdater() {
  const { t, i18n, ready, currentLanguage } = useLanguages();

  useEffect(() => {
    if (!ready) return;

    // Update document title and html lang on language changes
    try {
      document.title = t("title");
      document.documentElement.lang = i18n.language || currentLanguage || "es";
    } catch (err) {
      // no-op
      console.error('[HeadUpdater] error updating head', err);
    }
  }, [ready, t, i18n.language, currentLanguage]);

  return null;
}
