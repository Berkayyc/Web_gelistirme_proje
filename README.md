<img width="1870" height="1015" alt="proje " src="https://github.com/user-attachments/assets/6c2cb8f4-0334-4a71-9953-30eb75ad25cc" />
# 📋 Görev Yöneticisi — Task Manager

React + Tailwind CSS ile geliştirilmiş, LocalStorage destekli tam CRUD görev yöneticisi uygulaması.

## 🚀 Teknolojiler

| Teknoloji | Açıklama |
|-----------|----------|
| **ReactJS** | UI kütüphanesi (Vite ile kurulum) |
| **Tailwind CSS** | CDN üzerinden utility-first CSS |
| **LocalStorage** | Tarayıcı taraflı veri kalıcılığı |
| **Netlify** | Ücretsiz hosting ve deploy |

## 📁 Proje Yapısı

```
task-manager/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # Giriş noktası
    ├── App.jsx               # State yönetimi & CRUD
    ├── components/
    │   ├── TaskForm.jsx      # Ekle / Güncelle formu
    │   ├── TaskCard.jsx      # Görev kartı (sil, düzenle)
    │   ├── StatsBar.jsx      # İstatistik özeti
    │   └── FilterBar.jsx     # Arama & filtreleme
    ├── pages/
    │   └── Home.jsx          # Ana sayfa layout
    └── interfaces/
        ├── Task.js           # Veri modeli & sabitler
        └── storage.js        # LocalStorage yardımcıları
```

## ⚡ CRUD İşlemleri

- ✅ **Ekle (Create):** Form ile başlık, açıklama, durum, öncelik girerek görev oluştur
- 📋 **Listele (Read):** Tüm görevleri kart görünümünde, filtreli / aranabilir şekilde gör
- ✏️ **Güncelle (Update):** Karttan "Düzenle" butonuna tıklayarak formu düzenle veya durumu anında değiştir
- 🗑️ **Sil (Delete):** Karttan "Sil" butonuna tıkla (onay ile)

## 🛠️ Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusu başlat
npm run dev

# Production build
npm run build
```

## 🌐 Netlify Deploy

1. `npm run build` çalıştır
2. `dist/` klasörünü Netlify'a sürükle-bırak **ya da**
3. GitHub'a push → Netlify'da repo'yu bağla → otomatik deploy

## 🔗 Linkler

- **GitHub:** [https://github.com/Berkayyc/Web_gelistirme_proje](#)
- **Canlı Demo:** [https://starlit-snickerdoodle-bce8dd.netlify.app](#)

---

