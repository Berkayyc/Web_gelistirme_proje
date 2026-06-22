// pages/Home.jsx
import { useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import StatsBar from '../components/StatsBar';
import FilterBar from '../components/FilterBar';

export default function Home({ tasks, onAdd, onUpdate, onDelete, onStatusChange }) {
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const handleSave = (task) => {
    if (editingTask) {
      onUpdate(task);
      setEditingTask(null);
    } else {
      onAdd(task);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filtered = tasks
    .filter(t => filter === 'all' || t.status === filter)
    .filter(t =>
      search === '' ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          📋 Görev Yöneticisi
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Görevlerini ekle, takip et, tamamla. Veriler LocalStorage'a kaydedilir.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sol: Form */}
        <div className="lg:col-span-1 space-y-6">
          <TaskForm
            onSave={handleSave}
            onCancel={() => setEditingTask(null)}
            editingTask={editingTask}
          />

          {/* İstatistikler */}
          <StatsBar tasks={tasks} />
        </div>

        {/* Sağ: Liste */}
        <div className="lg:col-span-2 space-y-5">
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
          />

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-5xl mb-4">📭</p>
              <p className="font-medium">Görev bulunamadı</p>
              <p className="text-sm mt-1">Yeni bir görev ekleyerek başlayabilirsin.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={onDelete}
                  onStatusChange={onStatusChange}
                />
              ))}
            </div>
          )}

          {filtered.length > 0 && (
            <p className="text-center text-xs text-gray-400 pt-2">
              {filtered.length} görev gösteriliyor
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
