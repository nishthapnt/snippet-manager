import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import CodeBlock from '../components/CodeBlock';

// add this import at the top
import Toast from '../components/Toast';


const LANGUAGES = ['javascript', 'python', 'typescript', 'html', 'css', 'bash', 'other'];

const emptyForm = {
  title: '',
  description: '',
  language: 'javascript',
  tags: '',        // comma-separated string in UI, converted to array on submit
  content: '',
};

const SnippetPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === undefined;

  const [form, setForm]         = useState(emptyForm);
  const [isEditing, setIsEditing] = useState(isNew);  // new = editing immediately
  const [loading, setLoading]   = useState(!isNew);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState('');

  // fetch existing snippet
  useEffect(() => {
    if (isNew) return;

    const fetchSnippet = async () => {
      try {
        const res = await api.get(`/snippets/${id}`);
        const s = res.data;
        setForm({
          title:       s.title,
          description: s.description || '',
          language:    s.language,
          tags:        s.tags?.join(', ') || '',   // array → comma string for input
          content:     s.content,
        });
      } catch (err) {
        setError('Snippet not found or not authorized.');
      } finally {
        setLoading(false);
      }
    };

    fetchSnippet();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    // convert tags string → cleaned array
    const payload = {
      ...form,
      tags: form.tags
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
    };

    try {
      if (isNew) {
  const res = await api.post('/snippets', payload);
  navigate(`/snippet/${res.data._id}`);
} else {
  await api.put(`/snippets/${id}`, payload);
  setIsEditing(false);
  showToast('Snippet saved!');   // ← add this
}
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this snippet?')) return;
    try {
      await api.delete(`/snippets/${id}`);
      navigate('/dashboard');
    } catch (err) {
      setError('Delete failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-8">

        {/* breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/dashboard" className="hover:text-white transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-gray-300">
            {isNew ? 'New Snippet' : form.title || 'Snippet'}
          </span>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400
                          text-sm rounded-lg px-4 py-3 mb-6">
            {error}
          </div>
        )}

        {/* VIEW MODE */}
        {!isEditing && (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-white text-2xl font-bold">{form.title}</h1>
                {form.description && (
                  <p className="text-gray-400 text-sm mt-1">{form.description}</p>
                )}
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-sm bg-gray-800 hover:bg-gray-700 text-white 
                             px-4 py-2 rounded-lg transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="text-sm bg-red-500/10 hover:bg-red-500/20 
                             text-red-400 px-4 py-2 rounded-lg transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>

            {/* language badge */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs px-2.5 py-1 bg-indigo-500/10 text-indigo-400 
                               border border-indigo-500/20 rounded-full">
                {form.language}
              </span>
              {form.tags && form.tags.split(',').map((tag) => tag.trim()).filter(Boolean).map((tag) => (
                <span key={tag}
                  className="text-xs px-2 py-0.5 bg-gray-800 text-gray-400 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            {/* syntax highlighted code */}
            <CodeBlock code={form.content} language={form.language} />
          </div>
        )}

        {/* EDIT / CREATE MODE */}
        {isEditing && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-white font-bold text-xl">
                {isNew ? 'New Snippet' : 'Edit Snippet'}
              </h1>
              {!isNew && (
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="text-sm text-gray-500 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>

            {/* title */}
            <div>
              <label className="text-sm text-gray-400 block mb-1">Title *</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="e.g. MongoDB connection helper"
                className="w-full bg-gray-900 border border-gray-800 text-white 
                           text-sm rounded-lg px-4 py-2.5 focus:outline-none 
                           focus:border-indigo-500 placeholder-gray-600"
              />
            </div>

            {/* description */}
            <div>
              <label className="text-sm text-gray-400 block mb-1">
                Description <span className="text-gray-600">(optional)</span>
              </label>
              <input
                type="text"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Short description of what this does"
                className="w-full bg-gray-900 border border-gray-800 text-white 
                           text-sm rounded-lg px-4 py-2.5 focus:outline-none 
                           focus:border-indigo-500 placeholder-gray-600"
              />
            </div>

            {/* language + tags row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-400 block mb-1">Language *</label>
                <select
                  name="language"
                  value={form.language}
                  onChange={handleChange}
                  className="w-full bg-gray-900 border border-gray-800 text-gray-300 
                             text-sm rounded-lg px-4 py-2.5 focus:outline-none 
                             focus:border-indigo-500"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 block mb-1">
                  Tags <span className="text-gray-600">(comma separated)</span>
                </label>
                <input
                  type="text"
                  name="tags"
                  value={form.tags}
                  onChange={handleChange}
                  placeholder="backend, auth, mongodb"
                  className="w-full bg-gray-900 border border-gray-800 text-white 
                             text-sm rounded-lg px-4 py-2.5 focus:outline-none 
                             focus:border-indigo-500 placeholder-gray-600"
                />
              </div>
            </div>

            {/* code */}
            <div>
              <label className="text-sm text-gray-400 block mb-1">Code *</label>
              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                required
                rows={14}
                placeholder="Paste your code here..."
                spellCheck={false}
                className="w-full bg-gray-950 border border-gray-800 text-gray-200 
                           text-sm font-mono rounded-lg px-4 py-3 focus:outline-none 
                           focus:border-indigo-500 placeholder-gray-700 resize-y"
              />
            </div>

            {/* preview while editing */}
            {form.content && (
              <div>
                <p className="text-xs text-gray-600 mb-2">Preview</p>
                <CodeBlock code={form.content} language={form.language} />
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 
                           text-white text-sm font-medium px-6 py-2.5 rounded-lg 
                           transition-colors"
              >
                {saving ? 'Saving...' : isNew ? 'Create Snippet' : 'Save Changes'}
              </button>
              <Link
                to="/dashboard"
                className="text-sm text-gray-500 hover:text-white 
                           transition-colors px-4 py-2.5"
              >
                Cancel
              </Link>
            </div>
          </form>
        )}

      </main>
      
    </div>
  );
};

export default SnippetPage;