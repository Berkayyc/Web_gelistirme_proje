// interfaces/Task.js
// Task veri modelini tanımlar

/**
 * @typedef {Object} Task
 * @property {string} id         - Benzersiz kimlik (UUID)
 * @property {string} title      - Görev başlığı
 * @property {string} description - Görev açıklaması
 * @property {'todo'|'progress'|'done'} status - Durum
 * @property {'low'|'medium'|'high'} priority  - Öncelik
 * @property {string} createdAt  - Oluşturma tarihi (ISO string)
 */

export const STATUS_OPTIONS = [
  { value: 'todo',     label: 'Yapılacak',   color: 'badge-todo' },
  { value: 'progress', label: 'Devam Ediyor', color: 'badge-progress' },
  { value: 'done',     label: 'Tamamlandı',  color: 'badge-done' },
];

export const PRIORITY_OPTIONS = [
  { value: 'low',    label: 'Düşük',  icon: '🟢' },
  { value: 'medium', label: 'Orta',   icon: '🟡' },
  { value: 'high',   label: 'Yüksek', icon: '🔴' },
];

export const createTask = ({ title, description, status = 'todo', priority = 'medium' }) => ({
  id: crypto.randomUUID(),
  title,
  description,
  status,
  priority,
  createdAt: new Date().toISOString(),
});
