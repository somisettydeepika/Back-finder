import { SearchResponse, SearchFilters } from '../types/book';

const BASE_URL = 'https://openlibrary.org';

export const searchBooks = async (filters: SearchFilters, page = 1, limit = 20): Promise<SearchResponse> => {
  const offset = (page - 1) * limit;
  const params = new URLSearchParams();
  
  // Build search query based on type
  switch (filters.searchType) {
    case 'title':
      params.append('title', filters.query);
      break;
    case 'author':
      params.append('author', filters.query);
      break;
    case 'subject':
      params.append('subject', filters.query);
      break;
    case 'isbn':
      params.append('isbn', filters.query);
      break;
    default:
      params.append('q', filters.query);
  }

  // Add filters
  if (filters.yearFrom || filters.yearTo) {
    const yearRange = `${filters.yearFrom || '*'}-${filters.yearTo || '*'}`;
    params.append('first_publish_year', yearRange);
  }

  if (filters.language) {
    params.append('language', filters.language);
  }

  if (filters.hasEbook) {
    params.append('has_fulltext', 'true');
  }

  // Sorting
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'new':
        params.append('sort', 'first_publish_year desc');
        break;
      case 'old':
        params.append('sort', 'first_publish_year asc');
        break;
      case 'rating':
        params.append('sort', 'rating desc');
        break;
    }
  }

  params.append('offset', offset.toString());
  params.append('limit', limit.toString());
  params.append('fields', 'key,title,author_name,first_publish_year,isbn,cover_i,subject,language,publisher,publish_date,number_of_pages_median,ratings_average,ratings_count,ebook_access,public_scan_b');

  try {
    const response = await fetch(`${BASE_URL}/search.json?${params}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};

export const getCoverUrl = (coverId: number, size: 'S' | 'M' | 'L' = 'M'): string => {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
};

export const getBookUrl = (key: string): string => {
  return `https://openlibrary.org${key}`;
};