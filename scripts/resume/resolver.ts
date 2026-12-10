import { Language } from '../../src/contexts';
import fs from 'node:fs';
import path from 'node:path';

const pages = ["common", "home", "cv", "aboutme"];

export class TranslationKey {
    readonly pageId: string;
    readonly path: string;
    readonly keys: string[];

    constructor(id: string) {
        const [pageId, ...keys] = id.split(".");
        this.pageId = pageId;
        this.path = id;
        this.keys = keys;
    }
}

type TranslationRecord = Record<string, Record<string, unknown>>;
type TranslationDictionary = Record<string, TranslationRecord>;

function loadTranslations(): TranslationDictionary {
  const result = {} as TranslationDictionary;

  for (const page of pages) {
    result[page] = {} as TranslationRecord;

    for (const language of Language.getLanguages()) {
      const filePath = path.join("public/translations", page, `${language.id}.json`);
      const raw = fs.readFileSync(filePath, 'utf-8');
      result[page][language.id] = JSON.parse(raw);
    }
  }

  return result;
}

export const translations = loadTranslations();

export function resolveTranslation<T = string>(translationKey: TranslationKey, language: Language): T {
    const pageData = translations[translationKey.pageId][language.id];
    const value = translationKey.keys
        .reduce<unknown>((acc, key) => (acc as Record<string, unknown>)?.[key], pageData);

    if (value === undefined) {
        throw new Error(`>!< Missing translation for page="${translationKey.pageId}", lang="${language.name}", path="${translationKey.path}" >!<`);
    }

    return value as T;
}