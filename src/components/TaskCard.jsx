// components/TaskCard.jsx
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../interfaces/Task';

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const status = STATUS_OPTIONS.find(s => s.value === task.status);
  const priority = PRIORITY_OPTIONS.find(p => p.value === task.priority);

  const formatDate = (iso) => new Date(iso).toLocaleDateString('tr-TR', {
    day: '2-digit', month: 'short', year: 'numeric'
  });

  return (
    <div className="task-enter bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col gap-3">
      {/* Üst satır: badge'ler */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${status?.color}`}>
          {status?.label}
        </span>
        <span className="text-xs font-medium text-gray-500">
          {priority?.icon} {priority?.label}
        </span>
        <span className="ml-auto text-xs text-gray-400">{formatDate(task.createdAt)}</span>
      </div>

      {/* Başlık & Açıklama */}
      <div>
        <h3 className={`font-semibold text-gray-800 text-base leading-snug ${task.status === 'done' ? 'line-through text-gray-400' : ''}`}>
          {task.title}
        </h3>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">{task.description}</p>
      </div>

      {/* Durum değiştir */}
      <div>
        <select
          value={task.status}
          onChange={e => onStatusChange(task.id, e.target.value)}
          className="w-full text-xs px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {/* Aksiyonlar */}
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 py-2 text-sm font-medium rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition"
        >
          ✏️ Düzenle
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="flex-1 py-2 text-sm font-medium rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition"
        >
          🗑 Sil
        </button>
      </div>
    </div>
  );
}
