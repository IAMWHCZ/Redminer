import { useState, useEffect } from "react";

interface Translations {
  [key: string]: string | Record<string, unknown>;
}

const useTranslation = () => {
  const [language, setLanguage] = useState<string>("en");
  const [translations, setTranslations] = useState<Translations>({});

  useEffect(() => {
    // Load language preference from chrome.storage
    if (chrome?.storage) {
      chrome.storage.sync.get(["language"], (result) => {
        const savedLanguage = result.language || "en";
        setLanguage(savedLanguage);
      });
    }
  }, []);

  useEffect(() => {
    // Load translations based on current language
    const loadTranslations = async () => {
      try {
        const response = await fetch(`/src/locales/${language}.json`);
        const data = await response.json();
        setTranslations(data);
      } catch (error) {
        console.error("Failed to load translations:", error);
        // Fallback to English if translation file fails to load
        if (language !== "en") {
          setLanguage("en");
        }
      }
    };

    loadTranslations();
  }, [language]);

  const changeLanguage = (newLanguage: string) => {
    setLanguage(newLanguage);

    // Save language preference to chrome.storage
    if (chrome?.storage) {
      chrome.storage.sync.set({ language: newLanguage }, () => {
        console.log("Language preference saved:", newLanguage);
      });
    }
  };

  const t = (key: string, fallback?: string) => {
    const keys = key.split(".");
    let value: string | Record<string, unknown> = translations;

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = (value as Record<string, unknown>)[k] as
          | string
          | Record<string, unknown>;
      } else {
        return fallback || key;
      }
    }

    return typeof value === "string" ? value : fallback || key;
  };

  return { t, language, changeLanguage };
};

export default useTranslation;
