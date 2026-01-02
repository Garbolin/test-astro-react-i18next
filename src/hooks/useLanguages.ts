import { useTranslation } from "react-i18next";
import { useEffect, useCallback } from "react";


export function useLanguages() {
  const { t, i18n, ready } = useTranslation("common");

  // Detectar idioma del navegador
  const detectBrowserLanguage = useCallback(() => {
    if (typeof navigator !== "undefined") {
      return navigator.language.split("-")[0] || "es";
    }
    return "es";
  }, []);

  // Cargar desde localStorage
  const loadStoredLanguage = useCallback(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("userLanguage") || detectBrowserLanguage();
    }
    return "es";
  }, [detectBrowserLanguage]);

  const changeLanguage = useCallback((lng: string) => {
    i18n.changeLanguage(lng);
    // Persistir
    if (typeof window !== "undefined") {
      localStorage.setItem("userLanguage", lng);
    }
  }, [i18n]);

  const supportedLanguages = ["es", "en"];

  return {
    t,
    i18n,
    ready,
    currentLanguage: i18n.language,
    changeLanguage,
    supportedLanguages,
    detectBrowserLanguage,
    loadStoredLanguage,
  };
}