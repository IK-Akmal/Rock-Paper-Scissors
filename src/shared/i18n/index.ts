import i18n from "i18next";
import HttpBackend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

import { DEFAULT_LANGUAGE, LANGUAGES } from "@/shared/config";

i18n
  .on("languageChanged", (lng) => {
    document.documentElement.lang = lng;
    document.title = i18n.t("appHeader.logo");
    localStorage.setItem("language", lng);
  })
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    supportedLngs: LANGUAGES,
    lng: localStorage.getItem("language") || DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,

    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json",
    },

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
