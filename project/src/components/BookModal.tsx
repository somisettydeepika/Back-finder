import React from 'react';
import { X, ExternalLink, Calendar, User, BookOpen, Star, Globe, Building } from 'lucide-react';
import { Book } from '../types/book';
import { getCoverUrl, getBookUrl } from '../utils/api';

interface BookModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

const BookModal: React.FC<BookModalProps> = ({ book, isOpen, onClose }) => {
  if (!isOpen || !book) return null;

  const coverUrl = book.cover_i ? getCoverUrl(book.cover_i, 'L') : null;
  const openLibraryUrl = getBookUrl(book.key);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Book Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Book Cover */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                {coverUrl ? (
                  <img
                    src={coverUrl}
                    alt={book.title}
                    className="w-full max-w-sm mx-auto rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="w-full max-w-sm mx-auto h-96 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg shadow-lg flex items-center justify-center">
                    <BookOpen className="h-24 w-24 text-blue-400" />
                  </div>
                )}

                <div className="mt-6 space-y-3">
                  <a
                    href={openLibraryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <ExternalLink className="h-5 w-5" />
                    View on Open Library
                  </a>

                  {book.ebook_access && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <span className="text-green-800 text-sm font-medium">
                        📚 E-book available for reading
                      </span>
                    </div>
                  )}

                  {book.public_scan_b && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <span className="text-blue-800 text-sm font-medium">
                        🔍 Digital scan available
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Book Information */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{book.title}</h1>

                {book.author_name && book.author_name.length > 0 && (
                  <div className="flex items-start gap-3 mb-4">
                    <User className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <span className="text-gray-600 text-sm">Author(s)</span>
                      <p className="text-lg text-gray-900">
                        {book.author_name.join(', ')}
                      </p>
                    </div>
                  </div>
                )}

                {(book.first_publish_year || book.publish_date) && (
                  <div className="flex items-start gap-3 mb-4">
                    <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <span className="text-gray-600 text-sm">Publication</span>
                      <p className="text-lg text-gray-900">
                        {book.first_publish_year}
                        {book.publish_date && book.publish_date.length > 0 && (
                          <span className="text-gray-600 ml-2">
                            (Various editions: {book.publish_date.slice(0, 3).join(', ')})
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                )}

                {book.publisher && book.publisher.length > 0 && (
                  <div className="flex items-start gap-3 mb-4">
                    <Building className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <span className="text-gray-600 text-sm">Publisher(s)</span>
                      <p className="text-lg text-gray-900">
                        {book.publisher.slice(0, 3).join(', ')}
                        {book.publisher.length > 3 && ` +${book.publisher.length - 3} more`}
                      </p>
                    </div>
                  </div>
                )}

                {book.language && book.language.length > 0 && (
                  <div className="flex items-start gap-3 mb-4">
                    <Globe className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <span className="text-gray-600 text-sm">Language(s)</span>
                      <p className="text-lg text-gray-900">
                        {book.language.join(', ')}
                      </p>
                    </div>
                  </div>
                )}

                {(book.ratings_average && book.ratings_count) && (
                  <div className="flex items-start gap-3 mb-4">
                    <Star className="h-5 w-5 text-yellow-500 mt-0.5 fill-current" />
                    <div>
                      <span className="text-gray-600 text-sm">Rating</span>
                      <p className="text-lg text-gray-900">
                        {book.ratings_average.toFixed(1)} out of 5
                        <span className="text-gray-600 ml-2">
                          ({book.ratings_count} ratings)
                        </span>
                      </p>
                    </div>
                  </div>
                )}

                {book.number_of_pages_median && (
                  <div className="flex items-start gap-3 mb-4">
                    <BookOpen className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <span className="text-gray-600 text-sm">Pages</span>
                      <p className="text-lg text-gray-900">
                        {book.number_of_pages_median} pages (median)
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {book.isbn && book.isbn.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">ISBN Numbers</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {book.isbn.slice(0, 6).map((isbn, index) => (
                      <div key={index} className="p-2 bg-gray-50 rounded text-sm font-mono">
                        {isbn}
                      </div>
                    ))}
                    {book.isbn.length > 6 && (
                      <div className="p-2 bg-gray-100 rounded text-sm text-gray-600">
                        +{book.isbn.length - 6} more ISBNs
                      </div>
                    )}
                  </div>
                </div>
              )}

              {book.subject && book.subject.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Subjects & Topics</h3>
                  <div className="flex flex-wrap gap-2">
                    {book.subject.map((subject, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookModal;