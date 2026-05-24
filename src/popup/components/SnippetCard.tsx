import type { SnippetItem } from '../../shared/types';

interface SnippetCardProps {
  snippet: SnippetItem;
  isCopied: boolean;
  onCopy: (snippet: SnippetItem) => void;
}

export function SnippetCard({ snippet, isCopied, onCopy }: SnippetCardProps) {
  return (
    <article className="snippet-card">
      <div className="snippet-card__header">
        <h3 className="snippet-card__label">{snippet.label}</h3>
        <button
          type="button"
          className={`snippet-card__button${isCopied ? ' snippet-card__button--copied' : ''}`}
          onClick={() => onCopy(snippet)}
        >
          {isCopied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <p className="snippet-card__value">{snippet.value}</p>
    </article>
  );
}

