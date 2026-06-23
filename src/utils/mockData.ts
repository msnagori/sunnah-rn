export const initialCategories = [
  // Media -> Audio
  { id: 'cat_audio_daily_duas', type: 'audio', title: 'Daily Duas', count: 45 },
  { id: 'cat_audio_quran', type: 'audio', title: 'Quran Recitations', count: 120 },
  { id: 'cat_audio_lectures', type: 'audio', title: 'Islamic Lectures', count: 78 },
  { id: 'cat_audio_hadith', type: 'audio', title: 'Hadith Explanations', count: 32 },
  { id: 'cat_audio_morning_evening', type: 'audio', title: 'Morning & Evening Adhkar', count: 28 },
  { id: 'cat_audio_khutbahs', type: 'audio', title: 'Friday Khutbahs', count: 5 },
  
  // Media -> E-Books
  { id: 'cat_ebook_tafsir', type: 'ebook', title: 'Tafsir Books', count: 18 },
  { id: 'cat_ebook_hadith', type: 'ebook', title: 'Hadith Collections', count: 24 },
  { id: 'cat_ebook_fiqh', type: 'ebook', title: 'Fiqh & Jurisprudence', count: 35 },
  { id: 'cat_ebook_history', type: 'ebook', title: 'Islamic History', count: 22 },
  { id: 'cat_ebook_seerah', type: 'ebook', title: 'Seerah Books', count: 15 },
  { id: 'cat_ebook_aqeedah', type: 'ebook', title: 'Aqeedah & Beliefs', count: 1 },

  // Media -> Gallery
  { id: 'img_quran_1', type: 'gallery', title: 'Quran', url: 'https://images.pexels.com/photos/36188881/pexels-photo-36188881.jpeg' },
  { id: 'img_arch_1', type: 'gallery', title: 'Architecture', url: 'https://images.unsplash.com/photo-1548048026-5a1a941d93d3' },
  { id: 'img_holy_1', type: 'gallery', title: 'Holy Book', url: 'https://images.pexels.com/photos/36188888/pexels-photo-36188888.jpeg' },
  { id: 'img_arch_2', type: 'gallery', title: 'Architecture', url: 'https://images.unsplash.com/photo-1564769625905-50e93615e769' },
  { id: 'img_read_1', type: 'gallery', title: 'Reading', url: 'https://images.pexels.com/photos/6802973/pexels-photo-6802973.jpeg' },
  { id: 'img_pray_1', type: 'gallery', title: 'Prayer', url: 'https://images.pexels.com/photos/36331167/pexels-photo-36331167.jpeg' },

  // Sunnah categories
  { id: 'cat_sunnah_awakening', type: 'sunnah', title: 'Sunnah Upon Awakening', count: 6 },
  { id: 'cat_sunnah_istinja', type: 'sunnah', title: 'Sunnah of Istinja (Toilet)', count: 6 },
  { id: 'cat_sunnah_ghusal', type: 'sunnah', title: 'Sunnah of Ghusal', count: 6 },
  { id: 'cat_sunnah_wudhu', type: 'sunnah', title: 'Sunnah of Wudhu', count: 6 },
  { id: 'cat_sunnah_miswaak', type: 'sunnah', title: 'Sunnah of Miswaak', count: 6 },
  { id: 'cat_sunnah_masjid', type: 'sunnah', title: 'Sunnah for Proceeding to the Masjid', count: 6 },
];

export const initialItems = [
  // Example Audio Items
  { id: 'item_audio_1', categoryId: 'cat_audio_daily_duas', title: 'Morning Adhkar', author: 'Sheikh Abdul Rahman Al-Sudais', duration: '12:34', url: 'https://example.com/audio1.mp3', isDownloaded: false },
  { id: 'item_audio_2', categoryId: 'cat_audio_daily_duas', title: 'Evening Adhkar', author: 'Sheikh Abdul Rahman Al-Sudais', duration: '10:22', url: 'https://example.com/audio2.mp3', isDownloaded: false },
  { id: 'item_audio_3', categoryId: 'cat_audio_daily_duas', title: 'Dua Before Sleep', author: 'Sheikh Mishary Rashid', duration: '8:15', url: 'https://example.com/audio3.mp3', isDownloaded: false },
  
  // Example E-Book Items
  { id: 'item_ebook_1', categoryId: 'cat_ebook_tafsir', title: 'Tafsir Ibn Kathir', author: 'Imam Ibn Kathir', pages: 1248, isDownloaded: true },
  { id: 'item_ebook_2', categoryId: 'cat_ebook_tafsir', title: 'Tafsir Al-Jalalayn', author: 'Jalal ad-Din al-Mahalli', pages: 864, isDownloaded: false },

  // Example Sunnah Point
  { id: 'item_sunnah_1', categoryId: 'cat_sunnah_awakening', title: 'To hasten in the making of Ghusal. (It is a major sin to delay the Fardh ghusal. (Mishkat).', isDownloaded: true },
  { id: 'item_sunnah_2', categoryId: 'cat_sunnah_awakening', title: 'Sunnah method of performing ghusal:', subtitle: '', isDownloaded: true },
  { id: 'item_sunnah_3', categoryId: 'cat_sunnah_awakening', title: 'To wipe the body dry or not to, are both Sunnah.', isDownloaded: true },
];
