import type { SnippetCategory, SnippetItem } from '../../shared/types';
import { SnippetCard } from './SnippetCard';

interface CategorySectionProps {
  category: SnippetCategory;
  copiedSnippetId: string | null;
  onCopy: (snippet: SnippetItem) => void;
}

export function CategorySection({
  category,
  copiedSnippetId,
  onCopy
}: CategorySectionProps) {
  return (
    <section className="category-section">
      <div className="category-section__header">
        <h2 className="category-section__title">{category.title}</h2>
      </div>

      <div className="category-section__list">
        {category.items.map((snippet) => (
          <SnippetCard
            key={snippet.id}
            snippet={snippet}
            isCopied={copiedSnippetId === snippet.id}
            onCopy={onCopy}
          />
        ))}
      </div>
    </section>
  );
}

