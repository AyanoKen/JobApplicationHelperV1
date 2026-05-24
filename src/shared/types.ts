export interface SnippetItem {
  id: string;
  label: string;
  value: string;
}

export interface SnippetCategory {
  id: string;
  title: string;
  items: SnippetItem[];
}

