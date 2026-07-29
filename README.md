# Ardi Salim — Portfolio

Portfolio satu halaman milik Ardi Salim, mahasiswa Teknologi Rekayasa Otomasi
Universitas Diponegoro. Antarmukanya mengusung konsep interactive sketchbook
dengan tekstur kertas, ilustrasi garis, dan storytelling berbasis scroll.

## Fitur

- Hero dengan animasi pembuka singkat dan ilustrasi sistem otomasi
- Profil, pendidikan, dan perjalanan pengalaman berbentuk sketchbook
- Tool board untuk kemampuan embedded systems, IoT, hardware, dan software
- Galeri proyek pinned di desktop serta daftar ringan di tablet dan mobile
- Arsip proyek dengan filter kategori
- Dark mode, navigasi keyboard, dan dukungan `prefers-reduced-motion`
- Konten terpusat di `src/lib/data.ts`

## Teknologi

- Next.js 16 dan React 19
- TypeScript
- Tailwind CSS 4
- GSAP + ScrollTrigger
- Lenis
- next-themes
- Lucide React

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Validasi

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Memperbarui konten

Data profil, pendidikan, pengalaman, proyek, kemampuan, catatan, dan tautan
kontak berada di `src/lib/data.ts`. Aset publik tersedia di folder `public`.
