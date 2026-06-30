# Portfolio Website Setup Guide

Portfolio website React Anda sudah berhasil disetup dengan desain two-column layout yang modern dan responsif!

## 🎨 Desain yang Telah Diimplementasikan

### Layout
- ✅ Two-column split screen layout
- ✅ Sidebar kiri (sticky): nama, title, bio, navigation menu, social icons
- ✅ Kolom kanan (scrollable): About, Experience, Projects sections
- ✅ Fully responsive untuk semua ukuran layar

### Color Scheme
- **Background**: #0f172a (dark navy)
- **Text utama**: #e2e8f0 (soft white)
- **Text highlight**: #60a5fa (electric blue)
- **Font**: Inter (system sans-serif fallback)

### Features
- ✅ Smooth scroll antar section
- ✅ Active state pada navigation (garis panjang saat aktif)
- ✅ Social media icons (GitHub, LinkedIn, CodePen, Instagram)
- ✅ Fully responsive design (desktop, tablet, mobile)
- ✅ Custom scrollbar styling
- ✅ Hover effects pada links dan buttons

## 📝 Cara Menyesuaikan Konten

### 1. Update Informasi Pribadi di `src/App.jsx`

#### Ganti Nama
```jsx
<h1 className="name">Nama Kamu</h1>  // Ganti "Nama Kamu" dengan nama Anda
```

#### Ganti Title
```jsx
<p className="title">Machine Learning Engineer / AI Engineer</p>
```

#### Ganti Bio Singkat
```jsx
<p className="bio">
  [Ganti dengan bio singkat Anda - ideally 2-3 baris]
</p>
```

### 2. Update Link Social Media

Cari bagian `.social-icons` dalam `src/App.jsx` dan update URL:

```jsx
<a href="https://github.com/YOUR_USERNAME">  {/* Ganti URL */}
<a href="https://linkedin.com/in/YOUR_PROFILE">
<a href="https://codepen.io/YOUR_USERNAME">
<a href="https://instagram.com/YOUR_USERNAME">
```

### 3. Update Section About

Ganti konten paragraf di section About dengan background dan passion Anda.

### 4. Update Section Experience

Setiap pengalaman kerja memiliki struktur ini:

```jsx
<div className="experience-item">
  <h3>
    [Job Title] <span className="highlight">@ [Company Name]</span>
  </h3>
  <p className="period">[Start Date] - [End Date]</p>
  <ul>
    <li>[Achievement/Responsibility 1]</li>
    <li>[Achievement/Responsibility 2]</li>
    <li>[Achievement/Responsibility 3]</li>
  </ul>
</div>
```

Tambah atau hapus `<div className="experience-item">` sesuai kebutuhan.

### 5. Update Section Projects

Setiap project memiliki struktur:

```jsx
<div className="project-item">
  <h3>Project Name</h3>
  <p className="tech-stack">
    <span className="badge">Tech1</span>
    <span className="badge">Tech2</span>
    <span className="badge">Tech3</span>
  </p>
  <p>Project description...</p>
</div>
```

Tambah atau hapus `<div className="project-item">` sesuai kebutuhan.

### 6. Update Footer

Ganti "Nama Kamu" di footer:
```jsx
<p>© 2024 Nama Kamu. All rights reserved.</p>
```

## 🚀 Menjalankan Project

### Development Mode
```bash
npm run dev
```
Website akan berjalan di `http://localhost:5173/`

### Build untuk Production
```bash
npm run build
```
Output akan ada di folder `dist/`

### Preview Build
```bash
npm run preview
```

## 📦 Dependencies yang Digunakan

- **React 18+**: UI library
- **Vite**: Build tool modern dan cepat
- **react-icons**: Icon library untuk social media
- **CSS3**: Styling dengan custom properties dan media queries

## 📱 Responsive Breakpoints

Desain sudah dioptimalkan untuk:
- **Desktop**: 1024px ke atas
- **Tablet**: 768px - 1024px
- **Mobile**: di bawah 768px
- **Small Mobile**: di bawah 480px

## 🎨 Customization Tips

### Ubah Color Scheme
Edit di `src/App.css` bagian `:root`:
```css
:root {
  --primary-bg: #0f172a;      /* Ubah background */
  --primary-text: #e2e8f0;    /* Ubah text color */
  --accent: #60a5fa;           /* Ubah accent/highlight color */
}
```

### Ubah Font
Edit di `src/App.css` atau import font dari Google Fonts:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap');

body {
  font-family: 'YourFont', sans-serif;
}
```

### Ubah Spacing/Padding
Edit properties di `src/App.css` untuk `.sidebar`, `.content`, `.section`, dll.

### Ubah Animation/Transition
Edit `transition` properties di `.nav-link::before`, `.social-link`, dll.

## 🔗 Links yang Perlu Diupdate

- [ ] Ganti semua "Nama Kamu" dengan nama Anda
- [ ] Update social media URLs
- [ ] Update section About dengan bio Anda
- [ ] Update Experience items
- [ ] Update Projects items
- [ ] Update footer year jika diperlukan

## 📚 File Structure

```
src/
├── App.jsx          # Main component (semua konten ada di sini)
├── App.css          # Styling utama
├── index.css        # Base styling
├── main.jsx         # Entry point
└── index.html       # HTML template
```

## ✨ Tips Pengembangan Lebih Lanjut

1. **Add More Sections**: Duplikasi struktur section dan tambahkan navigation item
2. **Add Image/Avatar**: Tambahkan foto di sidebar, buat folder `public/images/`
3. **Add Project Links**: Tambahkan link ke GitHub, live demo, atau website project
4. **Add PDF Resume**: Embed atau link ke file resume
5. **Add Contact Form**: Integrate dengan email service seperti EmailJS atau Formspree
6. **Add Dark/Light Toggle**: Implementasi theme switcher dengan CSS variables
7. **Add Animation**: Gunakan Framer Motion atau React Spring untuk smooth animations
8. **Add Blog Section**: Integrate dengan CMS atau Markdown files

## 🐛 Troubleshooting

### Port 5173 sudah terpakai
```bash
npm run dev -- --port 5174
```

### Module tidak ditemukan
```bash
npm install
```

### Build gagal
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📖 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [react-icons Library](https://react-icons.github.io/react-icons)
- [CSS Variables Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)

---

**Selamat! Portfolio website Anda sudah siap. Mulai customize dengan informasi pribadi Anda dan tunjukkan kepada dunia!** 🎉
