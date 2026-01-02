import { useState } from "react";
import { Button } from "./ui/button";
import { useLanguages } from "../hooks/useLanguages";

export function LanguageIsland() {
  const { t, changeLanguage, currentLanguage } = useLanguages();
  const [count, setCount] = useState(0);

  const toggleLanguage = async () => {
    const next = currentLanguage?.startsWith("es") ? "en" : "es";
    console.log('[LanguageIsland] toggleLanguage called — current:', currentLanguage, 'next:', next);
    try {
      await changeLanguage(next);
      console.log('[LanguageIsland] changeLanguage finished');
    } catch (err) {
      console.error('[LanguageIsland] changeLanguage error', err);
    }
  };

  return (
    <div className="space-y-4">
      <p>{t("title")}</p>

      <Button onClick={() => setCount((c) => c + 1)}>
        {t("button", { count })}
      </Button>

      <Button variant="outline" onClick={toggleLanguage}>
        {t("switch_language")}
      </Button>
    </div>
  );
}