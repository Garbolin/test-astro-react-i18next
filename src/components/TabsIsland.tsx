import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
// import { useTranslation } from "react-i18next";
import { useLanguages } from "../hooks/useLanguages";
import i18n from "i18next";

export function TabsIsland({ initialLanguage = "es" }: { initialLanguage?: string }) {
    const { t, changeLanguage, ready, currentLanguage } = useLanguages();

    const toggleLanguage = () => {
        const next = currentLanguage?.startsWith("es") ? "en" : "es";
        changeLanguage(next);
    };

    return (
            <div className="max-w-md mx-auto py-8 space-y-4">
            <div className="flex justify-end">
                <button
                type="button"
                className="text-sm underline"
                onClick={toggleLanguage}
                >
                {i18n.language.startsWith("es") ? "Switch to English" : "Cambiar a español"}
                </button>
            </div>

            <Tabs defaultValue="account" className="w-full">
                <TabsList className="grid grid-cols-3">
                <TabsTrigger value="account">
                    {t("tabs_account")}
                </TabsTrigger>
                <TabsTrigger value="password">
                    {t("tabs_password")}
                </TabsTrigger>
                <TabsTrigger value="settings">
                    {t("tabs_settings")}
                </TabsTrigger>
                </TabsList>

                <TabsContent value="account" className="mt-4">
                <p className="text-sm text-muted-foreground">
                    {t("tabs_account_content")}
                </p>
                </TabsContent>

                <TabsContent value="password" className="mt-4">
                <p className="text-sm text-muted-foreground">
                    {t("tabs_password_content")}
                </p>
                </TabsContent>

                <TabsContent value="settings" className="mt-4">
                <p className="text-sm text-muted-foreground">
                    {t("tabs_settings_content")}
                </p>
                </TabsContent>
            </Tabs>
            </div>
    );
}
