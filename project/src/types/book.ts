export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  isbn?: string[];
  cover_i?: number;
  subject?: string[];
  language?: string[];
  publisher?: string[];
  publish_date?: string[];
  number_of_pages_median?: number;
  ratings_average?: number;
  ratings_count?: number;
  ebook_access?: string;
  public_scan_b?: boolean;
}

export interface SearchResponse {
  docs: Book[];
  numFound: number;
  start: number;
}

export interface SearchFilters {
  searchType: 'title' | 'author' | 'subject' | 'isbn' | 'general';
  query: string;
  yearFrom?: string;
  yearTo?: string;
  language?: string;
  hasEbook?: boolean;
  sortBy?: 'relevance' | 'new' | 'old' | 'rating';
}