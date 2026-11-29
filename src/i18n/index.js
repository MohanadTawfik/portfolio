import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en.js";
import ar from "./ar.js";

export const LANGS = [
  { code: "en", label: "EN", dir: "ltr", name: "English" },
  { code: "ar", label: "عربي", dir: "rtl", name: "العربية" },
];

export function applyDirection(lng) {
  const dir = lng === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lng;
  document.documentElement.dir = dir;
}

const stored = (() => {
  try {
    return window.localStorage.getItem("lang");
  } catch {
    return null;
  }
})();

/* LANGS is an array — `in` would test indices, not codes, so the stored
   preference must be matched against the code values explicitly. */
const initialLng =
  stored && LANGS.some((l) => l.code === stored) ? stored : "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLng,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
  returnObjects: true,
});

applyDirection(i18n.language);

export async function changeLanguage(lng) {
  await i18n.changeLanguage(lng);
  applyDirection(lng);
  try {
    window.localStorage.setItem("lang", lng);
  } catch {
    /* storage unavailable — non-critical */
  }
}

export default i18n;
