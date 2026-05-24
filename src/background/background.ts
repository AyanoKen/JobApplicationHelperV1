import { ensureSnippetsInitialized } from '../storage/snippets';

chrome.runtime.onInstalled.addListener(() => {
  void ensureSnippetsInitialized();
});

