# Employee Sanction Management System - Frontend

Frontend aplikasi untuk sistem manajemen sanksi karyawan yang dibangun dengan React, TypeScript, dan Vite.

## 🚀 Fitur

- ✅ **Daftar Sanksi** - Tampilkan semua sanksi dengan filter dan sorting
- ✅ **Detail Sanksi** - Lihat informasi lengkap sanksi
- ✅ **Form Pendaftaran** - Tambah sanksi baru dengan validasi
- ✅ **Update Status** - Setujui atau tolak sanksi
- ✅ **Responsive Design** - Tampilan optimal di semua perangkat
- ✅ **Real-time Notifications** - Toast notifications untuk feedback
- ✅ **Modern UI** - Desain modern dengan Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📋 Prerequisites

- Node.js (v18 atau lebih tinggi)
- npm atau yarn
- Backend API sudah berjalan di `http://localhost:3000`

## 🔧 Installation

1. **Masuk ke direktori frontend**:
```bash
cd frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Setup environment variables**:
```bash
# File .env sudah ada, pastikan API URL sesuai
VITE_API_URL=http://localhost:3000
```

4. **Jalankan development server**:
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

## 📁 Struktur Proyek

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── CreateSanctionForm.tsx    # Form tambah sanksi
│   │   ├── SanctionList.tsx          # Daftar sanksi
│   │   ├── SanctionDetail.tsx        # Detail sanksi
│   │   └── Layout.tsx                # Layout wrapper
│   ├── services/
│   │   └── api.ts                    # API service layer
│   ├── types/
│   │   └── sanction.types.ts         # TypeScript interfaces
│   ├── App.tsx                       # Main app component
│   ├── main.tsx                      # Entry point
│   └── index.css                     # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎨 Components

### 1. SanctionList
- Menampilkan tabel semua sanksi
- Fitur refresh data
- Link ke detail dan form tambah
- Badge untuk status dan jenis sanksi

### 2. CreateSanctionForm
- Form lengkap dengan validasi
- Input untuk semua field required
- Dropdown untuk enum types
- Error handling dan success notification

### 3. SanctionDetail
- Tampilan detail lengkap sanksi
- Button approve/reject untuk status PENDING
- Informasi timestamps
- Badge status dengan warna

### 4. Layout
- Header dengan navigasi
- Logo dan branding
- Active state untuk menu
- Footer dengan copyright

## 🔌 API Integration

Frontend mengkonsumsi REST API dari backend:

```typescript
// GET all sanctions
GET /api/sanctions

// GET single sanction
GET /api/sanctions/:id

// POST create sanction
POST /api/sanctions

// PATCH update status
PATCH /api/sanctions/:id/status
```

## 🎯 Available Scripts

```bash
# Development server dengan hot reload
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview

# Linting
npm run lint
```

## 🌈 Styling

Menggunakan **Tailwind CSS** untuk styling modern dan responsive:

- Utility-first CSS framework
- Custom color scheme
- Responsive breakpoints
- Hover states dan transitions
- Custom components

### Color Palette
- **Primary**: Blue (600-800)
- **Success**: Green (600-800)
- **Warning**: Yellow (600-800)
- **Danger**: Red (600-800)
- **Neutral**: Gray (50-900)

## 🔐 Environment Variables

```env
VITE_API_URL=http://localhost:3000
```

## 📱 Pages & Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | SanctionList | Homepage dengan daftar sanksi |
| `/create` | CreateSanctionForm | Form tambah sanksi baru |
| `/sanction/:id` | SanctionDetail | Detail dan update status |

## 🎭 User Flow

### 1. Lihat Daftar Sanksi
- Buka homepage
- Lihat semua sanksi dalam tabel
- Filter by status (badge colors)
- Klik "Detail" untuk info lengkap

### 2. Tambah Sanksi Baru
- Klik "Tambah Sanksi" di header/button
- Isi form dengan data lengkap
- Submit form
- Redirect ke homepage dengan notification

### 3. Update Status Sanksi
- Buka detail sanksi
- Klik "Setujui" atau "Tolak" (untuk status PENDING)
- Konfirmasi dengan notification
- Status badge berubah otomatis

## 🐛 Error Handling

Frontend menangani berbagai error:
- Network errors
- API validation errors (422)
- Not found errors (404)
- Conflict errors (409)
- Server errors (500)

Semua error ditampilkan sebagai toast notifications dengan pesan yang jelas.

## ⚡ Performance

- Code splitting dengan React Router
- Lazy loading untuk route components
- Optimized bundle dengan Vite
- CSS purging dengan Tailwind

## 📦 Build untuk Production

```bash
# Build aplikasi
npm run build

# Preview build
npm run preview

# Deploy folder dist/ ke server
```

Build output akan ada di folder `dist/` yang siap deploy.

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload folder dist/ ke Netlify
```

### Custom Server
```bash
npm run build
# Copy folder dist/ ke web server
# Configure nginx/apache untuk SPA routing
```

## 🔧 Troubleshooting

### Port sudah digunakan
```bash
# Edit vite.config.ts
server: {
  port: 5174, // Ganti port
}
```

### API tidak terkoneksi
- Cek backend sudah running di port 3000
- Cek VITE_API_URL di file .env
- Cek CORS settings di backend

### Build error
```bash
# Clear node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📸 Screenshots

### Homepage - Daftar Sanksi
Tabel dengan fitur refresh, tambah, dan detail view

### Form Tambah Sanksi
Form lengkap dengan validasi dan error messages

### Detail Sanksi
Tampilan detail dengan button approve/reject

## 🤝 Integration dengan Backend

Frontend berkomunikasi dengan backend melalui:
- REST API calls via axios
- JSON request/response
- Error handling untuk semua HTTP codes
- TypeScript types matching backend DTOs

## 📚 Learn More

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Router](https://reactrouter.com)

## 📄 License

MIT

---

**Status**: ✅ Complete and Ready to Use

**Version**: 1.0.0

**Last Updated**: November 21, 2025
