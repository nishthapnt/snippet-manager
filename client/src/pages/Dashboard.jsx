import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import SnippetCard from '../components/SnippetCard';

const LANGUAGES = ['javascript', 'python', 'typescript', 'html', 'css', 'bash', 'other'];

const Dashboard = () => {
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [language, setLanguage] = useState('');
  const [tag, setTag]           = useState('');

  useEffect(() => {
    document.title = 'SnippetVault';
  }, []);

  useEffect(() => {
    fetchSnippets();
  }, [search, language, tag]);

  const fetchSnippets = async () => {
    try {
      setLoading(true);
      const params = {};
      if (search)   params.search   = search;
      if (language) params.language = language;
      if (tag)      params.tag      = tag;

      const res = await api.get('/snippets', { params });
      setSnippets(res.data);
    } catch (err) {
      console.error('Failed to fetch snippets', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this snippet?')) return;
    try {
      await api.delete(`/snippets/${id}`);
      setSnippets((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  const clearFilters = () => {
    setSearch('');
    setLanguage('');
    setTag('');
  };

  const hasFilters = search || language || tag;

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-8">

        {/* header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-white text-xl font-bold">My Snippets</h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {snippets.length} snippet{snippets.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link
            to="/snippet/new"
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm
                       font-medium px-4 py-2 rounded-lg transition-colors"
          >
            + New Snippet
          </Link>
        </div>

        {/* filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="text"
            placeholder="Search title or tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gray-900 border border-gray-800 text-white text-sm
                       rounded-lg px-4 py-2 w-64 focus:outline-none
                       focus:border-indigo-500 placeholder-gray-600"
          />

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-gray-900 border border-gray-800 text-sm rounded-lg
                       px-4 py-2 text-gray-300 focus:outline-none
                       focus:border-indigo-500"
          >
            <option value="">All languages</option>
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Filter by tag..."
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="bg-gray-900 border border-gray-800 text-white text-sm
                       rounded-lg px-4 py-2 w-40 focus:outline-none
                       focus:border-indigo-500 placeholder-gray-600"
          />

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-gray-500 hover:text-white transition-colors px-2"
            >
              Clear
            </button>
          )}
        </div>

        {/* content */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 
                                      rounded-xl p-5 space-y-3 animate-pulse">
                <div className="flex justify-between">
                  <div className="h-4 bg-gray-800 rounded w-2/3" />
                  <div className="h-4 bg-gray-800 rounded w-16" />
                </div>
                <div className="h-3 bg-gray-800 rounded w-1/2" />
                <div className="h-20 bg-gray-950 rounded-lg" />
                <div className="flex gap-2">
                  <div className="h-5 bg-gray-800 rounded-full w-12" />
                  <div className="h-5 bg-gray-800 rounded-full w-16" />
                </div>
              </div>
            ))}
          </div>

        ) : snippets.length === 0 ? (
          <div className="text-center py-24 border border-dashed 
                          border-gray-800 rounded-2xl">
            <div className="text-4xl mb-4">
              {hasFilters ? '🔍' : '📋'}
            </div>
            <p className="text-gray-400 font-medium mb-1">
              {hasFilters ? 'No snippets match your filters' : 'No snippets yet'}
            </p>
            <p className="text-gray-600 text-sm mb-6">
              {hasFilters
                ? 'Try a different search or clear your filters'
                : 'Save your first reusable piece of code'}
            </p>
            {hasFilters ? (
              <button
                onClick={clearFilters}
                className="text-sm text-indigo-400 hover:text-indigo-300 
                           transition-colors"
              >
                Clear filters
              </button>
            ) : (
              <Link
                to="/snippet/new"
                className="text-sm bg-indigo-600 hover:bg-indigo-500 text-white
                           px-5 py-2.5 rounded-lg transition-colors"
              >
                + Create your first snippet
              </Link>
            )}
          </div>

        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {snippets.map((snippet) => (
              <SnippetCard
                key={snippet._id}
                snippet={snippet}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default Dashboard;