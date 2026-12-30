# Aplikasi Kurikulum Merdeka SMP Negeri 3 Mojolaban

## 1. Unggah ke GitHub
1. Buat repository baru di github.com, pilih **Private**.
2. Klik **uploading an existing file**.
3. Ekstrak zip, lalu seret SEMUA isi folder (termasuk folder `api`) ke halaman itu. Klik **Commit changes**.

## 2. Deploy di Vercel
1. Masuk ke vercel.com dengan akun GitHub.
2. **Add New > Project**, pilih repository tadi, Framework Preset: **Other**.
3. Buka **Environment Variables**, isi:
   - `GEMINI_API_KEY` : key dari Google AI Studio
   - `KODE_AKSES` : kata sandi buatan sendiri (panjang, sulit ditebak)
4. Klik **Deploy**.

Jika variabel diubah setelah deploy, lakukan **Redeploy**.

## Penting
- Jangan pernah menulis API Key di dalam file atau mengunggah file `.env`.
- AI hanya berjalan di alamat Vercel, tidak saat `index.html` dibuka langsung dari komputer.
