import React from 'react';
import { BookOpen, Search } from 'lucide-react';

interface EmptyStateProps {
  type: 'search' | 'no-results' | 'favorites';
  query?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ type, query }) => {
  const content = {
    search: {
      icon: <Search className="h-16 w-16 text-gray-300" />,
      title: "Discover Your Next Great Read",
      description: "Search through millions of books by title, author, subject, or ISBN. Use the search bar above to get started.",
      tips: [
        "Try searching for your favorite author",
        "Look for books by subject or genre",
        "Use the advanced filters for more specific results",
      ]
    },
    'no-results': {
      icon: <BookOpen className="h-16 w-16 text-gray-300" />,
      title: `No books found for "${query}"`,
      description: "Try adjusting your search terms or filters to find what you're looking for.",
      tips: [
        "Check for typos in your search",
        "Try broader search terms",
        "Remove some filters to expand results",
        "Search by author name instead of book title",
      ]
    },
    favorites: {
      icon: <BookOpen className="h-16 w-16 text-gray-300" />,
      title: "No Favorites Yet",
      description: "Books you mark as favorites will appear here. Start searching and click the heart icon on books you love!",
      tips: [
        "Search for books you've enjoyed",
        "Mark interesting books for later reading",
        "Build your personal reading list",
      ]
    }
  };

  const { icon, title, description, tips } = content[type];

  return (
    <div className="text-center py-16 px-4">
      <div className="flex justify-center mb-6">
        {icon}
      </div>
      
      <h3 className="text-2xl font-semibold text-gray-900 mb-4">
        {title}
      </h3>
      
      <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
        {description}
      </p>

      <div className="bg-blue-50 rounded-xl p-6 max-w-md mx-auto">
        <h4 className="font-medium text-blue-900 mb-3">💡 Pro Tips:</h4>
        <ul className="text-blue-800 text-sm space-y-2">
          {tips.map((tip, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default EmptyState;