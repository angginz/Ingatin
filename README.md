# 📝 Ingatin

Ingatin adalah aplikasi pencatatan sederhana berbasis web yang dibuat menggunakan Vue 3 dan Vite.

Aplikasi ini dirancang untuk menyimpan catatan secara lokal di browser menggunakan `localStorage`, sehingga tidak membutuhkan backend maupun database.

Project ini merupakan hasil rewrite dari versi sebelumnya yang menggunakan HTML, Bootstrap, jQuery, dan JavaScript vanilla menjadi arsitektur Vue yang lebih modern dan lebih mudah dikembangkan.

---

## ✨ Features

- Create note
- Edit note
- Autosave
- Search notes
- Search by title, content, dan tags
- Sort notes
  - Recently Updated
  - Recently Created
  - Title
- Pin / Unpin notes
- Archive / Unarchive notes
- Move notes to Trash
- Restore notes
- Permanent delete
- Empty Trash
- Multi-select notes
- Bulk move to Trash
- Undo delete
- Tags
- Grid View
- List View
- Dark Mode
- Responsive layout
- Local storage persistence
- Keyboard shortcuts
- Custom confirmation modal
- Import / Export notes (JSON backup)
- Auto title
- Note colors
- Tag filter
- Note duplication
- Checklist notes
- Automatic Trash cleanup (30 days)
- Quick Guide modal & starter note

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `N` | Create new note |
| `/` | Focus search |
| `?` | Open Quick Guide |
| `Esc` | Close editor / modal / cancel selection |
| `Alt + N` | Create new note anytime |
| `Cmd + Enter` | Create new note on macOS |
| `Ctrl + Enter` | Create new note on Windows / Linux |

Keyboard shortcut `N` dan `/` tidak akan dijalankan ketika pengguna sedang mengetik di input atau editor.

---

## 🛠 Tech Stack

- [Vue 3](https://vuejs.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide Vue Next](https://lucide.dev/)
- Browser Local Storage

---

## 📦 Installation

Clone repository:

```bash
git clone <repository-url>
```

Masuk ke directory project:

```bash
cd Ingatin
```

Install dependencies
```bash
npm install
```

Jalankan development server
```bash
npm run dev
```

Build Production server
```bash
npm run build
```
---
## 📁 Project Struktur

```text
Ingatin/
├── public/
├── src/
│   ├── components/
│   │   ├── AppSidebar.vue
│   │   ├── ConfirmModal.vue
│   │   ├── EmptyState.vue
│   │   ├── GuideModal.vue
│   │   ├── NoteCard.vue
│   │   ├── NoteEditor.vue
│   │   ├── NoteMenu.vue
│   │   └── UndoToast.vue
│   │
│   ├── composables/
│   │   ├── useNotes.js
│   │   └── useTheme.js
│   │
│   ├── utils/
│   │   ├── noteColors.js
│   │   └── storage.js
│   │
│   ├── App.vue
│   ├── main.js
│   └── style.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md

```
---

## 🚀 Future Roadmap
```md
- [x] Custom confirmation modal
- [x] Import / Export notes
- [x] JSON backup
- [ ] Markdown editor
- [ ] Rich text editor
- [x] Checklist
- [x] Auto title
- [x] Note colors
- [x] Tag filter
- [ ] Drag and drop
- [x] Note duplication
- [x] Automatic Trash cleanup
- [ ] PWA support
- [ ] Offline installation
- [ ] IndexedDB storage
- [ ] Cloud synchronization
- [ ] Authentication
- [ ] Backend API
- [ ] Sync antar perangkat

```
---
## 📄 License

This project is intended for learning and personal development.

Feel free to modify and expand the project.
