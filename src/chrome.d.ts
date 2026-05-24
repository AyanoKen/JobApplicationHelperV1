interface ChromeStorageItems {
  [key: string]: unknown;
}

interface ChromeRuntimeError {
  message?: string;
}

interface ChromeStorageArea {
  get(
    keys: string | string[] | ChromeStorageItems | null,
    callback: (items: ChromeStorageItems) => void
  ): void;
  set(items: ChromeStorageItems, callback?: () => void): void;
}

interface ChromeRuntimeEvent {
  addListener(callback: () => void): void;
}

interface ChromeRuntimeApi {
  lastError?: ChromeRuntimeError;
  onInstalled: ChromeRuntimeEvent;
}

interface ChromeApi {
  storage: {
    local: ChromeStorageArea;
  };
  runtime: ChromeRuntimeApi;
}

declare const chrome: ChromeApi;

