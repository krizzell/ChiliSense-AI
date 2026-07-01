# ChiliSense AI

Sistem pendukung keputusan berbasis AI untuk memprediksi harga cabai. Dibangun dengan Laravel 12, Inertia.js, React, dan TypeScript.

## Fitur Saat Ini

- Autentikasi terpisah untuk **petani** dan **admin**
- Panel admin dengan CRUD master data:
  - Jenis cabai
  - Lokasi
  - Data harga (termasuk import CSV)
  - Data cuaca
  - Artikel edukasi
  - Manajemen pengguna
- Dashboard admin dengan statistik real-time
- UI petani (dashboard, prediksi, profit, riwayat, edukasi) — masih fase berikutnya

## Persyaratan

- PHP 8.2+
- Composer
- Node.js 18+
- SQLite (development) atau MySQL (production)

## Instalasi

```bash
# Clone & masuk ke folder proyek
cd chilisense-ai

# Install dependensi
composer install
npm install

# Environment
cp .env.example .env
php artisan key:generate

# Database
php artisan migrate:fresh --seed
php artisan storage:link

# Jalankan
php artisan serve
npm run dev
```

Buka http://localhost:8000

## Akun Demo

| Role   | Email                   | Password |
|--------|-------------------------|----------|
| Admin  | admin@chilisense.test   | password |
| Petani | petani@chilisense.test  | password |

Admin login: http://localhost:8000/admin/login

## Konfigurasi MySQL (Production)

Ubah di `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=chilisense
DB_USERNAME=root
DB_PASSWORD=
```

## Import Data Harga CSV

Format kolom wajib:

```csv
chili_type,location,price,recorded_at
Cabai Rawit Merah,Garut,45000,2025-01-15
```

- `chili_type` harus sesuai nama di master data
- `location` menggunakan nama kota (contoh: Garut)

## Struktur Proyek

```
app/
├── Http/Controllers/Admin/   # CRUD admin
├── Http/Requests/Admin/      # Validasi form
├── Policies/                 # Authorization
├── Services/                 # Business logic
database/
├── migrations/
└── seeders/
resources/js/
├── Pages/Admin/              # Halaman admin
└── Components/ChiliSense/    # UI components
```

## Roadmap

- [x] Fase 1: Fondasi & database
- [x] Fase 2: Panel admin CRUD
- [ ] Fase 3: Pipeline data harga & cuaca
- [ ] Fase 4: Fitur petani dengan data real
- [ ] Fase 5: Engine prediksi AI/ML
