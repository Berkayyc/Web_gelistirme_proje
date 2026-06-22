// components/StatsBar.jsx
export default function StatsBar({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter(t => t.status === 'done').length;
  const progress = tasks.filter(t => t.status === 'progress').length;
  const todo = tasks.filter(t => t.status === 'todo').length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {[
        { label: 'Toplam Görev', value: total, color: 'text-gray-700', bg: 'bg-white' },
        { label: 'Yapılacak',    value: todo,  color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { label: 'Devam Eden',   value: progress, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Tamamlanan',   value: done,  color: 'text-emerald-600', bg: 'bg-emerald-50' },
      ].map(s => (
        <div key={s.label} className={`${s.bg} rounded-2xl p-4 border border-gray-100 shadow-sm`}>
          <p className="text-xs text-gray-500 font-medium">{s.label}</p>
          <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
        </div>
      ))}
      {total > 0 && (
        <div className="col-span-2 sm:col-span-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>İlerleme</span>
            <span>{pct}% tamamlandı</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2.5">
            <div
              className="bg-indigo-500 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
