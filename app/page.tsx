'use client';

import { useState } from 'react';

// Define types for our API response
interface SearchResponse {
  answer: string;
  query: string;
}

interface ErrorResponse {
  error: string;
}

export default function Home() {
  // State management for the search functionality
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Helper function to handle example question clicks
  const handleExampleClick = async (question: string) => {
    setQuery(question);
    
    // Reset previous results and start loading
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      // Call our API route
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: question.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Handle API errors
        const errorData = data as ErrorResponse;
        throw new Error(errorData.error || 'Something went wrong');
      }

      // Set the successful response
      setResponse(data as SearchResponse);
    } catch (err) {
      // Handle network or other errors
      setError(err instanceof Error ? err.message : 'Something went wrong, please try again');
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Don't search if query is empty
    if (!query.trim()) return;

    // Reset previous results and start loading
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      // Call our API route
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: query.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Handle API errors
        const errorData = data as ErrorResponse;
        throw new Error(errorData.error || 'Something went wrong');
      }

      // Set the successful response
      setResponse(data as SearchResponse);
    } catch (err) {
      // Handle network or other errors
      setError(err instanceof Error ? err.message : 'Something went wrong, please try again');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            Ruby Query
          </h1>
          <p className="text-gray-600 text-sm">
            Search precious stones supply chain information
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSearch} className="mb-12">
            <div className="flex gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask your question..."
                className="flex-1 px-4 py-3 text-base border border-gray-200 rounded-md focus:outline-none focus:border-gray-400 transition-colors"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="px-6 py-3 text-sm bg-black text-white rounded-md hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? '...' : 'Search'}
              </button>
            </div>
          </form>

          {/* Loading Spinner */}
          {loading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-5 w-5 border-b border-gray-400"></div>
              <p className="mt-2 text-gray-500 text-sm">Searching...</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-gray-50 border border-gray-200 rounded-md p-4 mb-8">
              <p className="text-gray-700 text-sm">{error}</p>
            </div>
          )}

          {/* Search Results */}
          {response && (
            <div className="border border-gray-200 rounded-md p-6 mb-8">
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {response.answer}
              </div>
            </div>
          )}

          {/* Example Questions */}
          {!response && !loading && !error && (
            <div className="text-center">
              <p className="text-gray-500 text-sm mb-4">Try asking:</p>
              <div className="space-y-2">
                <button
                  onClick={() => handleExampleClick("How are diamonds certified and tracked through the supply chain?")}
                  className="block w-full px-4 py-2 text-sm text-left bg-gray-50 text-gray-700 rounded-md hover:bg-gray-100 transition-colors border border-gray-200"
                >
                  How are diamonds certified and tracked through the supply chain?
                </button>
                <button
                  onClick={() => handleExampleClick("What are the main challenges in ruby mining logistics?")}
                  className="block w-full px-4 py-2 text-sm text-left bg-gray-50 text-gray-700 rounded-md hover:bg-gray-100 transition-colors border border-gray-200"
                >
                  What are the main challenges in ruby mining logistics?
                </button>
                <button
                  onClick={() => handleExampleClick("How do emerald traders verify authenticity in the supply chain?")}
                  className="block w-full px-4 py-2 text-sm text-left bg-gray-50 text-gray-700 rounded-md hover:bg-gray-100 transition-colors border border-gray-200"
                >
                  How do emerald traders verify authenticity in the supply chain?
                </button>
                <button
                  onClick={() => handleExampleClick("What is the typical journey of a sapphire from mine to market?")}
                  className="block w-full px-4 py-2 text-sm text-left bg-gray-50 text-gray-700 rounded-md hover:bg-gray-100 transition-colors border border-gray-200"
                >
                  What is the typical journey of a sapphire from mine to market?
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}