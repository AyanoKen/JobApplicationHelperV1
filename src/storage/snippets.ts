import { cloneDefaultSnippets } from '../shared/defaults';
import type { SnippetCategory } from '../shared/types';

const SNIPPETS_STORAGE_KEY = 'jobClipboardSnippets';

const isExtensionStorageAvailable = (): boolean =>
  typeof chrome !== 'undefined' && typeof chrome.storage?.local !== 'undefined';

const getRuntimeErrorMessage = (): string | null => chrome.runtime.lastError?.message ?? null;

const readStoredSnippets = async (): Promise<SnippetCategory[] | null> => {
  if (!isExtensionStorageAvailable()) {
    return null;
  }

  return new Promise((resolve, reject) => {
    chrome.storage.local.get(SNIPPETS_STORAGE_KEY, (result) => {
      const errorMessage = getRuntimeErrorMessage();

      if (errorMessage) {
        reject(new Error(errorMessage));
        return;
      }

      const storedValue = result[SNIPPETS_STORAGE_KEY];
      resolve(Array.isArray(storedValue) ? (storedValue as SnippetCategory[]) : null);
    });
  });
};

export const getSnippets = async (): Promise<SnippetCategory[]> => {
  const storedSnippets = await readStoredSnippets();
  return storedSnippets ?? cloneDefaultSnippets();
};

export const saveSnippets = async (snippets: SnippetCategory[]): Promise<void> => {
  if (!isExtensionStorageAvailable()) {
    return;
  }

  return new Promise((resolve, reject) => {
    chrome.storage.local.set({ [SNIPPETS_STORAGE_KEY]: snippets }, () => {
      const errorMessage = getRuntimeErrorMessage();

      if (errorMessage) {
        reject(new Error(errorMessage));
        return;
      }

      resolve();
    });
  });
};

export const ensureSnippetsInitialized = async (): Promise<SnippetCategory[]> => {
  const storedSnippets = await readStoredSnippets();

  if (storedSnippets) {
    return storedSnippets;
  }

  const defaults = cloneDefaultSnippets();
  await saveSnippets(defaults);
  return defaults;
};

