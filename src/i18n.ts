import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../public/locales/en/common.json";
import es from "../public/locales/es/common.json";

i18n
    .use(initReactI18next)
    .init({
        astroReactI18next: {
            defaultLocale: "es",
            locales: ["es", "en"],
            prefixDefaultLocale: false,
            domains: [],
            reservedRoutes: [],
        },
        lng: "es",
        fallbackLng: "es",
        debug: false,
        resources: {
            en: {
                common: en
            },
            es: {
                common: es
            }
        },
        interpolation: {
            escapeValue: false,
        },
});

export default i18n;