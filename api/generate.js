// Fungsi server Vercel. API Key hanya ada di Environment Variables, tidak pernah dikirim ke browser.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Metode tidak diizinkan' });

  const { GEMINI_API_KEY, KODE_AKSES, GEMINI_MODEL = 'gemini-3.5-flash-lite' } = process.env;
  if (!GEMINI_API_KEY || !KODE_AKSES) return res.status(500).json({ error: 'Server belum diatur (Environment Variables)' });

  const { prompt, kode } = req.body || {};
  if (kode !== KODE_AKSES) return res.status(401).json({ error: 'Kode akses salah' });
  if (typeof prompt !== 'string' || !prompt || prompt.length > 60000) return res.status(400).json({ error: 'Permintaan tidak valid' });

  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    });
    if (!r.ok) return res.status(r.status).json({ error: 'Gemini menolak permintaan (HTTP ' + r.status + ')' });
    const data = await r.json();
    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
    return res.status(200).json({ text });
  } catch {
    return res.status(502).json({ error: 'Gagal menghubungi Gemini' });
  }
}
