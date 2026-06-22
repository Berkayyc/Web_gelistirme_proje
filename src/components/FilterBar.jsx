// components/FilterBar.jsx
import { STATUS_OPTIONS } from '../interfaces/Task';

export default function FilterBar({ filter, setFilter, search, setSearch }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="🔍 Görev ara..."
        className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <div className="flex gap-2 flex-wrap">
        {[{ value: 'all', label: 'Tümü' }, ...STATUS_OPTIONS].map(s => (
          <button
            key={s.value}
            onClick={() => setFilter(s.value)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition
              ${filter === s.value
                ? 'bg-indigo-600 text-white shadow'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
