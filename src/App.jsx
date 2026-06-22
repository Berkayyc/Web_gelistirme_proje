// App.jsx
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import { loadTasks, saveTasks } from './interfaces/storage';

export default function App() {
  const [tasks, setTasks] = useState([]);

  // LocalStorage'dan yükle
  useEffect(() => {
    const saved = loadTasks();
    if (saved.length === 0) {
      // İlk açılışta örnek görevler
      const demo = [
        {
          id: crypto.randomUUID(),
          title: 'React projesini kur',
          description: 'Vite + React + Tailwind kurulumu yap ve proje yapısını oluştur.',
          status: 'done',
          priority: 'high',
          createdAt: new Date().toISOString(),
        },
        {
          id: crypto.randomUUID(),
          title: 'Komponent yapısını tasarla',
          description: 'Pages, Components, Interfaces klasörlerini oluştur ve mimarisini planla.',
          status: 'progress',
          priority: 'medium',
          createdAt: new Date().toISOString(),
        },
        {
          id: crypto.randomUUID(),
          title: 'Netlify ile yayına al',
          description: 'Projeyi GitHub\'a push\'la ve Netlify üzerinden deploy et.',
          status: 'todo',
          priority: 'low',
          createdAt: new Date().toISOString(),
        },
      ];
      setTasks(demo);
      saveTasks(demo);
    } else {
      setTasks(saved);
    }
  }, []);

  const persist = (updated) => {
    setTasks(updated);
    saveTasks(updated);
  };

  // EKLE
  const handleAdd = (task) => persist([task, ...tasks]);

  // GÜNCELLE
  const handleUpdate = (updated) =>
    persist(tasks.map(t => t.id === updated.id ? updated : t));

  // SİL
  const handleDelete = (id) => {
    if (window.confirm('Bu görevi silmek istediğine emin misin?')) {
      persist(tasks.filter(t => t.id !== id));
    }
  };

  // DURUM DEĞİŞTİR (hızlı güncelleme)
  const handleStatusChange = (id, status) =>
    persist(tasks.map(t => t.id === id ? { ...t, status } : t));

  return (
    <Home
      tasks={tasks}
      onAdd={handleAdd}
      onUpdate={handleUpdate}
      onDelete={handleDelete}
      onStatusChange={handleStatusChange}
    />
  );
}
