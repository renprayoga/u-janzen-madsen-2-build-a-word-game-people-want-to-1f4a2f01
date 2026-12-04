// MAKNA — the word list. Every playable word is one Indonesian word with
// its English gloss and the semantic family it belongs to. Two words are
// "related in meaning" when they share a family, are listed as synonyms, or
// are listed as antonyms. The list is hand-curated: common words a player
// can actually think of, so a chain never dead-ends on obscure vocabulary.
//
// Shape: [word, english gloss, family id]. Families are defined below in
// FAMILIES. Synonyms and antonyms are pairs of words from this list.
export const WORDS = [
  // laut — the sea
  ['laut', 'sea', 'laut'], ['samudra', 'ocean', 'laut'], ['ombak', 'wave', 'laut'],
  ['pantai', 'beach', 'laut'], ['pasir', 'sand', 'laut'], ['kapal', 'ship', 'laut'],
  ['perahu', 'boat', 'laut'], ['ikan', 'fish', 'laut'], ['nelayan', 'fisherman', 'laut'],
  ['garam', 'salt', 'laut'], ['karang', 'coral', 'laut'], ['pelabuhan', 'harbour', 'laut'],
  // hutan — the forest
  ['hutan', 'forest', 'hutan'], ['rimba', 'jungle', 'hutan'], ['pohon', 'tree', 'hutan'],
  ['daun', 'leaf', 'hutan'], ['akar', 'root', 'hutan'], ['bunga', 'flower', 'hutan'],
  ['burung', 'bird', 'hutan'], ['elang', 'eagle', 'hutan'], ['monyet', 'monkey', 'hutan'],
  ['harimau', 'tiger', 'hutan'], ['sungai', 'river', 'hutan'], ['danau', 'lake', 'hutan'],
  // dapur — the kitchen table
  ['nasi', 'rice', 'dapur'], ['roti', 'bread', 'dapur'], ['sayur', 'vegetable', 'dapur'],
  ['buah', 'fruit', 'dapur'], ['apel', 'apple', 'dapur'], ['pisang', 'banana', 'dapur'],
  ['mangga', 'mango', 'dapur'], ['kopi', 'coffee', 'dapur'], ['teh', 'tea', 'dapur'],
  ['gula', 'sugar', 'dapur'], ['dapur', 'kitchen', 'dapur'], ['piring', 'plate', 'dapur'],
  // tubuh — the body
  ['kepala', 'head', 'tubuh'], ['mata', 'eye', 'tubuh'], ['tangan', 'hand', 'tubuh'],
  ['kaki', 'foot', 'tubuh'], ['jantung', 'heart', 'tubuh'], ['rambut', 'hair', 'tubuh'],
  ['gigi', 'tooth', 'tubuh'], ['telinga', 'ear', 'tubuh'], ['hidung', 'nose', 'tubuh'],
  ['mulut', 'mouth', 'tubuh'], ['kulit', 'skin', 'tubuh'], ['tulang', 'bone', 'tubuh'],
  // emosi — feelings
  ['senang', 'happy', 'emosi'], ['gembira', 'joyful', 'emosi'], ['bahagia', 'blissful', 'emosi'],
  ['sedih', 'sad', 'emosi'], ['marah', 'angry', 'emosi'], ['kesal', 'annoyed', 'emosi'],
  ['takut', 'afraid', 'emosi'], ['khawatir', 'worried', 'emosi'], ['berani', 'brave', 'emosi'],
  ['cinta', 'love', 'emosi'], ['rindu', 'longing', 'emosi'], ['tenang', 'calm', 'emosi'],
  // cuaca — the weather
  ['panas', 'hot', 'cuaca'], ['dingin', 'cold', 'cuaca'], ['hujan', 'rain', 'cuaca'],
  ['angin', 'wind', 'cuaca'], ['awan', 'cloud', 'cuaca'], ['petir', 'lightning', 'cuaca'],
  ['matahari', 'sun', 'cuaca'], ['bulan', 'moon', 'cuaca'], ['bintang', 'star', 'cuaca'],
  ['salju', 'snow', 'cuaca'], ['kabut', 'fog', 'cuaca'], ['pelangi', 'rainbow', 'cuaca'],
  // kota — the city
  ['jalan', 'road', 'kota'], ['rumah', 'house', 'kota'], ['hunian', 'dwelling', 'kota'],
  ['sekolah', 'school', 'kota'], ['pasar', 'market', 'kota'], ['toko', 'shop', 'kota'],
  ['jembatan', 'bridge', 'kota'], ['mobil', 'car', 'kota'], ['kereta', 'train', 'kota'],
  ['pesawat', 'plane', 'kota'], ['taman', 'park', 'kota'], ['gedung', 'building', 'kota'],
  // sekolah — school things
  ['guru', 'teacher', 'sekolah'], ['pengajar', 'instructor', 'sekolah'], ['murid', 'pupil', 'sekolah'],
  ['buku', 'book', 'sekolah'], ['pena', 'pen', 'sekolah'], ['pensil', 'pencil', 'sekolah'],
  ['papan', 'board', 'sekolah'], ['kelas', 'class', 'sekolah'], ['pelajaran', 'lesson', 'sekolah'],
  ['ujian', 'exam', 'sekolah'], ['tas', 'bag', 'sekolah'], ['meja', 'desk', 'sekolah'],
  // hewan — animals
  ['kucing', 'cat', 'hewan'], ['anjing', 'dog', 'hewan'], ['ayam', 'chicken', 'hewan'],
  ['bebek', 'duck', 'hewan'], ['sapi', 'cow', 'hewan'], ['kambing', 'goat', 'hewan'],
  ['gajah', 'elephant', 'hewan'], ['singa', 'lion', 'hewan'], ['ular', 'snake', 'hewan'],
  ['kuda', 'horse', 'hewan'], ['kelinci', 'rabbit', 'hewan'], ['serigala', 'wolf', 'hewan'],
  // waktu — time
  ['pagi', 'morning', 'waktu'], ['siang', 'noon', 'waktu'], ['sore', 'afternoon', 'waktu'],
  ['malam', 'night', 'waktu'], ['hari', 'day', 'waktu'], ['minggu', 'week', 'waktu'],
  ['tahun', 'year', 'waktu'], ['jam', 'hour', 'waktu'], ['menit', 'minute', 'waktu'],
  ['detik', 'second', 'waktu'], ['kemarin', 'yesterday', 'waktu'], ['besok', 'tomorrow', 'waktu'],
  // musik — music
  ['lagu', 'song', 'musik'], ['gitar', 'guitar', 'musik'], ['piano', 'piano', 'musik'],
  ['drum', 'drum', 'musik'], ['penyanyi', 'singer', 'musik'], ['nada', 'note', 'musik'],
  ['irama', 'rhythm', 'musik'], ['konser', 'concert', 'musik'], ['tari', 'dance', 'musik'],
  ['panggung', 'stage', 'musik'], ['mikrofon', 'microphone', 'musik'], ['biola', 'violin', 'musik'],
  // benda — things and materials
  ['api', 'fire', 'benda'], ['air', 'water', 'benda'], ['tanah', 'soil', 'benda'],
  ['batu', 'stone', 'benda'], ['emas', 'gold', 'benda'], ['perak', 'silver', 'benda'],
  ['besi', 'iron', 'benda'], ['kayu', 'wood', 'benda'], ['kaca', 'glass', 'benda'],
  ['kertas', 'paper', 'benda'], ['kain', 'cloth', 'benda'], ['plastik', 'plastic', 'benda'],
  // sifat — qualities (opposites live here)
  ['besar', 'big', 'sifat'], ['kecil', 'small', 'sifat'], ['mungil', 'tiny', 'sifat'],
  ['raksasa', 'giant', 'sifat'], ['tinggi', 'tall', 'sifat'], ['rendah', 'low', 'sifat'],
  ['panjang', 'long', 'sifat'], ['pendek', 'short', 'sifat'], ['lebar', 'wide', 'sifat'],
  ['sempit', 'narrow', 'sifat'], ['tebal', 'thick', 'sifat'], ['tipis', 'thin', 'sifat'],
  ['berat', 'heavy', 'sifat'], ['ringan', 'light', 'sifat'],
];

/** Family id → [Indonesian name, English name]. */
export const FAMILIES = {
  laut: ['Laut', 'the sea'],
  hutan: ['Hutan', 'the forest'],
  dapur: ['Dapur', 'the kitchen table'],
  tubuh: ['Tubuh', 'the body'],
  emosi: ['Emosi', 'feelings'],
  cuaca: ['Cuaca', 'the weather'],
  kota: ['Kota', 'the city'],
  sekolah: ['Sekolah', 'school'],
  hewan: ['Hewan', 'animals'],
  waktu: ['Waktu', 'time'],
  musik: ['Musik', 'music'],
  benda: ['Benda', 'things'],
  sifat: ['Sifat', 'qualities'],
};

/** Pairs that mean nearly the same thing. Either direction counts. */
export const SYNONYMS = [
  ['laut', 'samudra'], ['hutan', 'rimba'], ['senang', 'gembira'],
  ['senang', 'bahagia'], ['gembira', 'bahagia'], ['kapal', 'perahu'],
  ['rumah', 'hunian'], ['guru', 'pengajar'], ['besar', 'raksasa'],
  ['kecil', 'mungil'], ['marah', 'kesal'], ['takut', 'khawatir'],
];

/** Pairs that mean the opposite. Either direction counts. */
export const ANTONYMS = [
  ['panas', 'dingin'], ['senang', 'sedih'], ['marah', 'tenang'],
  ['takut', 'berani'], ['pagi', 'malam'], ['siang', 'malam'],
  ['besar', 'kecil'], ['tinggi', 'rendah'], ['panjang', 'pendek'],
  ['lebar', 'sempit'], ['tebal', 'tipis'], ['berat', 'ringan'],
  ['raksasa', 'mungil'],
];
