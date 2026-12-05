// The word list the game checks against: everyday Indonesian words, 3 letters and up.
// Grouped by first letter so the chain can look up candidates quickly.
export const WORDS_BY_LETTER = {
  a: ['ada', 'adik', 'air', 'akar', 'alam', 'alat', 'anak', 'anda', 'aneh', 'angin', 'angka', 'anjing', 'antara', 'apel', 'api', 'apik', 'aras', 'arsip', 'asal', 'asam', 'asli', 'awan', 'awal', 'ayam', 'ayat'],
  b: ['baca', 'badan', 'baju', 'baku', 'balik', 'bambu', 'bangku', 'baru', 'batu', 'bawa', 'bayar', 'bebek', 'beda', 'bekas', 'belajar', 'beli', 'belum', 'benar', 'benci', 'benda', 'bentuk', 'berani', 'beras', 'besar', 'betul', 'bibir', 'biji', 'bintang', 'biru', 'bisa', 'buah', 'buku', 'bulan', 'bumi', 'bunga', 'burung', 'butuh'],
  c: ['cabang', 'cahaya', 'cari', 'catat', 'cegah', 'cepat', 'cerah', 'cerita', 'cinta', 'coba', 'cocok', 'cukup'],
  d: ['dada', 'daging', 'danau', 'dapat', 'darah', 'dari', 'dasar', 'datang', 'daun', 'daya', 'dekat', 'demi', 'dengan', 'dengar', 'desa', 'dingin', 'duduk', 'dunia', 'duri'],
  e: ['emas', 'enak', 'erat', 'esok'],
  f: ['foto', 'fajar'],
  g: ['gajah', 'gaji', 'gampang', 'garam', 'gedung', 'gelap', 'gigi', 'gila', 'goreng', 'gula', 'guna', 'gunung', 'guru'],
  h: ['habis', 'hadiah', 'halaman', 'halo', 'hampir', 'hangat', 'harga', 'hari', 'harum', 'hasil', 'hati', 'haus', 'hebat', 'hewan', 'hidup', 'hijau', 'hitam', 'hitung', 'hujan', 'hukum'],
  i: ['ibu', 'ikan', 'iklan', 'ikut', 'ilmu', 'indah', 'ingin', 'ini', 'isi', 'istri'],
  j: ['jalan', 'jam', 'jangan', 'janji', 'jarak', 'jatuh', 'jauh', 'jawab', 'jelas', 'jendela', 'jeruk', 'jual', 'juga', 'jujur', 'jumlah'],
  k: ['kaca', 'kaki', 'kalah', 'kalau', 'kali', 'kamar', 'kami', 'kamu', 'kandang', 'kantor', 'kapan', 'kapal', 'kata', 'kayu', 'kecil', 'kedua', 'kelas', 'kembali', 'kertas', 'kirim', 'kita', 'kucing', 'kuda', 'kunci', 'kuning', 'kursi'],
  l: ['lagi', 'lahir', 'laju', 'lama', 'lampu', 'langit', 'lapar', 'lari', 'laut', 'layar', 'lebar', 'lebih', 'lembut', 'lengan', 'lepas', 'lidah', 'lima', 'lomba', 'lupa', 'lurus'],
  m: ['makan', 'makna', 'malaikat', 'malam', 'mampu', 'mandi', 'manis', 'marah', 'mata', 'matahari', 'mau', 'meja', 'melodi', 'menang', 'mentari', 'merah', 'mesin', 'milik', 'minum', 'mobil', 'mudah', 'mulai', 'mulut', 'murah', 'musim'],
  n: ['nada', 'naga', 'naik', 'nama', 'nanti', 'nasi', 'nenek', 'niat', 'nilai', 'nona'],
  o: ['obat', 'olah', 'oleh', 'orang', 'otak'],
  p: ['padi', 'pagi', 'pahit', 'pakaian', 'paku', 'panas', 'pandai', 'panjang', 'pantai', 'paru', 'pasar', 'pasti', 'patah', 'payung', 'pedas', 'pelan', 'pemain', 'pendek', 'penting', 'pergi', 'perlu', 'pesan', 'pesta', 'pikir', 'pintu', 'pisang', 'pohon', 'pukul', 'pulang', 'putih'],
  q: [],
  r: ['raga', 'ragu', 'raja', 'ramai', 'rambut', 'rapi', 'rasa', 'ratu', 'rawat', 'rela', 'rendah', 'rindu', 'ringan', 'roti', 'ruang', 'rumah', 'rusak'],
  s: ['sabar', 'sakit', 'salah', 'sama', 'sangat', 'sapi', 'satu', 'saudara', 'sayang', 'sayur', 'sehat', 'sekolah', 'selamat', 'senang', 'senin', 'senja', 'sepeda', 'seru', 'siang', 'siap', 'sore', 'suka', 'suku', 'sungai', 'surat'],
  t: ['tahu', 'tajam', 'takut', 'tali', 'taman', 'tangan', 'tanah', 'tanya', 'tari', 'tawa', 'tebal', 'tegar', 'telur', 'teman', 'tempat', 'tenang', 'tepat', 'terang', 'tikus', 'tinggi', 'tidur', 'toko', 'tua', 'tulis', 'tunggu'],
  u: ['uang', 'uban', 'udara', 'ular', 'umur', 'untuk', 'upah', 'usaha'],
  v: ['virus'],
  w: ['wajah', 'waktu', 'warna', 'warung', 'waspada'],
  x: [],
  y: ['yakin'],
  z: ['zakat', 'zaman'],
};

/** Every word in the list, as a Set for O(1) checks. */
export const WORD_SET = new Set(Object.values(WORDS_BY_LETTER).flat());

/** First unused word in the list starting with `letter`, or null when there is none. */
export function firstWordStarting(letter, used) {
  const list = WORDS_BY_LETTER[letter] ?? [];
  for (const word of list) {
    if (!used.has(word)) return word;
  }
  return null;
}
