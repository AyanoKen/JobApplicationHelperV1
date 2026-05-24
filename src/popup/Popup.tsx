import { useEffect, useRef, useState } from 'react';
import { getSnippets } from '../storage/snippets';
import type { SnippetCategory, SnippetItem } from '../shared/types';
import { CategorySection } from './components/CategorySection';
import './popup.css';

export function Popup() {
  const [snippets, setSnippets] = useState<SnippetCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const loadSnippets = async () => {
      try {
        const storedSnippets = await getSnippets();
        setSnippets(storedSnippets);
      } catch (error) {
        console.error('Failed to load snippets.', error);
      } finally {
        setIsLoading(false);
      }
    };

    void loadSnippets();

    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (snippet: SnippetItem) => {
    try {
      await navigator.clipboard.writeText(snippet.value);
      setCopiedSnippetId(snippet.id);

      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }

      resetTimerRef.current = window.setTimeout(() => {
        setCopiedSnippetId(null);
      }, 1500);
    } catch (error) {
      console.error('Failed to copy snippet.', error);
    }
  };

  return (
    <main className="popup">
      <header className="popup__header">
        <p className="popup__eyebrow">Job Clipboard Helper</p>
        <h1 className="popup__title">Quick copy snippets for job applications</h1>
        <p className="popup__subtitle">
          Keep your most-used links and answers one click away.
        </p>
      </header>

      {isLoading ? (
        <div className="popup__status">Loading snippets...</div>
      ) : (
        <div className="popup__content">
          {snippets.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              copiedSnippetId={copiedSnippetId}
              onCopy={handleCopy}
            />
          ))}
        </div>
      )}
    </main>
  );
}

