import { Link } from 'react-router-dom';

// language badge colors
const langColors = {
  javascript: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  python:     'bg-blue-500/10 text-blue-400 border-blue-500/20',
  css:        'bg-pink-500/10 text-pink-400 border-pink-500/20',
  html:       'bg-orange-500/10 text-orange-400 border-orange-500/20',
  typescript: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  default:    'bg-gray-500/10 text-gray-400 border-gray-500/20',
};

const SnippetCard = ({ snippet, onDelete }) => {
  const colorClass = langColors[snippet.language] || langColors.default;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 
                    hover:border-gray-700 transition-colors flex flex-col gap-3">

      {/* top row */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-white font-medium text-sm leading-snug">
          {snippet.title}
        </h3>
        <span className={`text-xs px-2 py-0.5 rounded-full border shrink-0 ${colorClass}`}>
          {snippet.language}
        </span>
      </div>

      {/* description */}
      {snippet.description && (
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
          {snippet.description}
        </p>
      )}

      {/* code preview */}
      <pre className="bg-gray-950 rounded-lg px-4 py-3 text-xs text-gray-300 
                      overflow-hidden line-clamp-3 font-mono">
        {snippet.content}
      </pre>

      {/* tags */}
      {snippet.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {snippet.tags.map((tag) => (
            <span key={tag}
              className="text-xs px-2 py-0.5 bg-gray-800 text-gray-400 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* actions */}
      <div className="flex items-center gap-3 pt-1 border-t border-gray-800">
        <Link
          to={`/snippet/${snippet._id}`}
          className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          View / Edit
        </Link>
        <button
          onClick={() => onDelete(snippet._id)}
          className="text-xs text-red-500/70 hover:text-red-400 
                     transition-colors ml-auto"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default SnippetCard;