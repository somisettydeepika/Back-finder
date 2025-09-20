import React from 'react';
import { Heart, ExternalLink, Calendar, User, BookOpen, Star } from 'lucide-react';
import { Book } from '../types/book';
import { getCoverUrl, getBookUrl } from '../utils/api';

interface BookCardProps {
  book: Book;
  isFavorite: boolean;
  onToggleFavorite: (book: Book) => void;
  onClick: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, isFavorite, onToggleFavorite, onClick }) => {
  const coverUrl = book.cover_i ? getCoverUrl(book.cover_i, 'M') : null;
  const openLibraryUrl = getBookUrl(book.key);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(book);
  };

  const handleExternalLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(openLibraryUrl, '_blank');
  };

  return (
    <div
      onClick={() => onClick(book)}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 overflow-hidden group"
    >
      <div className="relative">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={book.title}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
            <BookOpen className="h-16 w-16 text-blue-400" />
          </div>
        )}
        
        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={handleFavoriteClick}
            className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
              isFavorite
                ? 'bg-red-500 text-white'
                : 'bg-white/80 text-gray-700 hover:bg-white'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
          
          <button
            onClick={handleExternalLinkClick}
            className="p-2 rounded-full bg-white/80 text-gray-700 hover:bg-white backdrop-blur-sm transition-colors"
            title="View on Open Library"
          >
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>

        {/* Badges */}
        <div className="absolute bottom-3 left-3 flex gap-2">
          {book.ebook_access && (
            <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full">
              E-book
            </span>
          )}
          {book.public_scan_b && (
            <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full">
              Scan Available
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2 leading-tight">
          {book.title}
        </h3>

        {book.author_name && book.author_name.length > 0 && (
          <div className="flex items-center gap-2 text-gray-600 mb-3">
            <User className="h-4 w-4" />
            <span className="text-sm line-clamp-1">
              {book.author_name.slice(0, 2).join(', ')}
              {book.author_name.length > 2 && ` +${book.author_name.length - 2} more`}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          {book.first_publish_year && (
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{book.first_publish_year}</span>
            </div>
          )}

          {book.ratings_average && book.ratings_count && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>{book.ratings_average.toFixed(1)}</span>
              <span className="text-gray-400">({book.ratings_count})</span>
            </div>
          )}
        </div>

        {book.subject && book.subject.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {book.subject.slice(0, 3).map((subject, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {subject}
              </span>
            ))}
            {book.subject.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{book.subject.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;