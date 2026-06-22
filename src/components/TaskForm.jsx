// components/TaskForm.jsx
import { useState, useEffect } from 'react';
import { STATUS_OPTIONS, PRIORITY_OPTIONS, createTask } from '../interfaces/Task';

export default function TaskForm({ onSave, onCancel, editingTask }) {
  const [form, setForm] = useState({ title: '', description: '', status: 'todo', priority: 'medium' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTask) setForm({ ...editingTask });
    else setForm({ title: '', description: '', status: 'todo', priority: 'medium' });
  }, [editingTask]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Başlık zorunludur.';
    if (!form.description.trim()) e.description = 'Açıklama zorunludur.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (editingTask) {
      onSave({ ...editingTask, ...form });
    } else {
      onSave(createTask(form));
    }
    setForm({ title: '', description: '', status: 'todo', priority: 'medium' });
  };

  const field = (key, val) => setForm(f => ({ ...f, [key]: val }));

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-5">
        {editingTask ? '✏️ Görevi Düzenle' : '➕ Yeni Görev Ekle'}
      </h2>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Başlık */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Başlık</label>
          <input
            type="text"
            value={form.title}
            onChange={e => field('title', e.target.value)}
            placeholder="Görev başlığı..."
            className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition
              ${errors.title ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
        </div>

        {/* Açıklama */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
          <textarea
            value={form.description}
            onChange={e => field('description', e.target.value)}
            placeholder="Görev açıklaması..."
            rows={3}
            className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition resize-none
              ${errors.description ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
          />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
        </div>

        {/* Durum & Öncelik */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Durum</label>
            <select
              value={form.status}
              onChange={e => field('status', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Öncelik</label>
            <select
              value={form.priority}
              onChange={e => field('priority', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              {PRIORITY_OPTIONS.map(p => <option key={p.value} value={p.value}>{p.icon} {p.label}</option>)}
            </select>
          </div>
        </div>

        {/* Butonlar */}
        <div className="flex gap-3 pt-1">
          <button
            type="submit"
            className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium text-sm transition"
          >
            {editingTask ? 'Güncelle' : 'Ekle'}
          </button>
          {editingTask && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium text-sm transition"
            >
              İptal
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
