import React, { useState, useEffect } from 'react';
import { BookOpen, Heart, Home, Search } from 'lucide-react';
import { Book, SearchFilters, SearchResponse } from './types/book';
import { searchBooks } from './utils/api';
import { useLocalStorage } from './hooks/useLocalStorage';
import SearchBar from './components/SearchBar';
import BookCard from './components/BookCard';
import BookModal from './components/BookModal';
import EmptyState from './components/EmptyState';
import LoadingGrid from './components/LoadingGrid';

type View = 'search' | 'favorites';

function App() {
  const [view, setView] = useState<View>('search');
  const [filters, setFilters] = useState<SearchFilters>({
    searchType: 'general',
    query: '',
    sortBy: 'relevance'
  });
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [favorites, setFavorites] = useLocalStorage<Book[]>('bookFinder-favorites', []);
  const [searchHistory, setSearchHistory] = useLocalStorage<string[]>('bookFinder-history', []);
  const [hasSearched, setHasSearched] = useState(false);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearch = async (page = 1) => {
    if (!filters.query.trim()) return;

    setLoading(true);
    setError(null);
    setCurrentPage(page);

    try {
      const response: SearchResponse = await searchBooks(filters, page);
      
      if (page === 1) {
        setBooks(response.docs);
        setHasSearched(true);
        
        // Add to search history
        const newHistory = [filters.query, ...searchHistory.filter(q => q !== filters.query)].slice(0, 10);
        setSearchHistory(newHistory);
      } else {
        setBooks(prev => [...prev, ...response.docs]);
      }
      
      setTotalResults(response.numFound);
    } catch (err) {
      setError('Failed to search books. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    handleSearch(currentPage + 1);
  };

  const toggleFavorite = (book: Book) => {
    const isFavorite = favorites.some(fav => fav.key === book.key);
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.key !== book.key));
    } else {
      setFavorites([book, ...favorites]);
    }
  };

  const isFavorite = (book: Book) => {
    return favorites.some(fav => fav.key === book.key);
  };

  const displayBooks = view === 'favorites' ? favorites : books;
  const showLoadMore = view === 'search' && books.length < totalResults && !loading;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">BookFinder</h1>
                <p className="text-sm text-gray-500">For College Students</p>
              </div>
            </div>
            
            <nav className="flex items-center gap-4">
              <button
                onClick={() => setView('search')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  view === 'search'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Search className="h-4 w-4" />
                Search
              </button>
              
              <button
                onClick={() => setView('favorites')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  view === 'favorites'
                    ? 'bg-red-100 text-red-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Heart className="h-4 w-4" />
                Favorites
                {favorites.length > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {favorites.length}
                  </span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        {view === 'search' && (
          <div className="mb-8">
            <SearchBar
              filters={filters}
              onFiltersChange={setFilters}
              onSearch={() => handleSearch()}
              isLoading={loading}
            />
          </div>
        )}

        {/* Results Header */}
        {view === 'search' && hasSearched && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Search Results
              {totalResults > 0 && (
                <span className="text-lg font-normal text-gray-600 ml-2">
                  ({totalResults.toLocaleString()} books found)
                </span>
              )}
            </h2>
          </div>
        )}

        {view === 'favorites' && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Your Favorites
              {favorites.length > 0 && (
                <span className="text-lg font-normal text-gray-600 ml-2">
                  ({favorites.length} {favorites.length === 1 ? 'book' : 'books'})
                </span>
              )}
            </h2>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
            <p className="text-red-800">{error}</p>
            <button
              onClick={() => handleSearch()}
              className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Content */}
        {loading && books.length === 0 ? (
          <LoadingGrid />
        ) : displayBooks.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {displayBooks.map((book) => (
                <BookCard
                  key={book.key}
                  book={book}
                  isFavorite={isFavorite(book)}
                  onToggleFavorite={toggleFavorite}
                  onClick={setSelectedBook}
                />
              ))}
            </div>

            {/* Load More Button */}
            {showLoadMore && (
              <div className="text-center mt-12">
                <button
                  onClick={handleLoadMore}
                  disabled={loading}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 mx-auto"
                >
                  {loading && (
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                  )}
                  Load More Books
                </button>
              </div>
            )}
          </>
        ) : (
          <EmptyState
            type={
              view === 'favorites'
                ? 'favorites'
                : hasSearched
                ? 'no-results'
                : 'search'
            }
            query={filters.query}
          />
        )}
      </div>

      {/* Book Detail Modal */}
      <BookModal
        book={selectedBook}
        isOpen={!!selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </div>
  );
}

export default App;