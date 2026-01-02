"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useLanguages } from "../hooks/useLanguages";

interface LanguageProviderProps {
  children: ReactNode;
  initialLanguage?: string; // Custom initialLanguage desde Astro
}

export function LanguageProvider({ 
    children, 
    initialLanguage = "es" 
    }: LanguageProviderProps) {
    const { i18n, ready, loadStoredLanguage } = useLanguages();

    useEffect(() => {
        if (ready) {
        // Prioridad: initialLanguage (de Astro) → localStorage → browser
        if (initialLanguage !== "es") {
            i18n.changeLanguage(initialLanguage);
        } else {
            const storedOrBrowser = loadStoredLanguage();
            i18n.changeLanguage(storedOrBrowser);
        }
        }
    }, [ready, i18n, initialLanguage, loadStoredLanguage]);

    return <>{children}</>;
}