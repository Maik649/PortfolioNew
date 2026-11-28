type Language = "en" | "de";
type TranslationCatalog = Record<string, string>;

const catalogPaths: Record<Language, string> = {
  en: "/api/english.json",
  de: "/api/german.json",
};

let catalogs: Record<Language, TranslationCatalog>;
let currentLanguage: Language = 'de';

async function loadCatalog(
  language: Language,
  path: string
): Promise<TranslationCatalog> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Could not load the ${language} translations (${response.status}).`);
  }

  const payload: unknown = await response.json();
  if (
    typeof payload !== "object" ||
    payload === null ||
    Array.isArray(payload) ||
    !(language in payload)
  ) {
    throw new Error(`The ${language} translation file has an invalid format.`);
  }

  const catalog = (payload as Record<string, unknown>)[language];
  if (typeof catalog !== "object" || catalog === null || Array.isArray(catalog)) {
    throw new Error(`The ${language} translation catalog is invalid.`);
  }

  const entries = Object.entries(catalog);
  if (entries.some(([, value]) => typeof value !== "string")) {
    throw new Error(`The ${language} translation catalog contains invalid entries.`);
  }

  return Object.fromEntries(entries) as TranslationCatalog;
}

function renderTranslations(): void {
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (!key) {
      return;
    }

    element.textContent = translate(key);
  });

  document
    .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "[data-i18n-placeholder]"
    )
    .forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (key) {
        element.placeholder = translate(key);
      }
    });

  document.querySelectorAll<HTMLButtonElement>("[data-language]").forEach((button) => {
    const selected = button.dataset.language === currentLanguage;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  document.documentElement.lang = currentLanguage;
}

export function translate(key: string): string {
  const value = catalogs?.[currentLanguage]?.[key];
  if (value === undefined) {
    throw new Error(`Missing ${currentLanguage} translation for "${key}".`);
  }

  return value;
}

export async function setupI18n(): Promise<void> {
  const [english, german] = await Promise.all([
    loadCatalog("en", catalogPaths.en),
    loadCatalog("de", catalogPaths.de),
  ]);
  catalogs = { en: english, de: german };

  document.querySelectorAll<HTMLButtonElement>("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.language;
      if (language !== "en" && language !== "de") {
        throw new Error(`Unsupported language selection: "${language}".`);
      }

      currentLanguage = language;
      renderTranslations();
      try {
        window.localStorage.setItem("portfolio-language", language);
      } catch (error) {
        console.error("Could not save the selected language.", error);
      }
    });
  });

  try {
    const savedLanguage = window.localStorage.getItem("portfolio-language");
    if (savedLanguage === "en" || savedLanguage === "de") {
      currentLanguage = savedLanguage;
    }
  } catch (error) {
    console.error("Could not read the saved language.", error);
  }

  renderTranslations();
}
