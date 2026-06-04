import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import uz from "./locales/uz/translation.json";
import en from "./locales/en/translation.json";
import ru from "./locales/ru/translation.json";
import ar from "./locales/ar/translation.json";
import tj from "./locales/tj/translation.json";
import tr from "./locales/tr/translation.json";
import ko from "./locales/ko/translation.json";
import es from "./locales/es/translation.json";
import hi from "./locales/hi/translation.json";

i18n.use(initReactI18next).init({
    resources: {
        uz: { translation: uz },
        en: { translation: en },
        ru: { translation: ru },
        ar: { translation: ar },
        tj: { translation: tj },
        tr: { translation: tr },
        ko: { translation: ko },
        es: { translation: es },
        hi: { translation: hi },
    },

    lng: localStorage.getItem("lang") || "uz",
    fallbackLng: "uz",

    interpolation: {
        escapeValue: false,
    },
});

export default i18n;