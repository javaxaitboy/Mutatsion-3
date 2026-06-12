# WorldExplorer — Dunyo Davlatlari Ma'lumotlar Platformasi

**WorldExplorer** - bu dunyodagi barcha mustaqil va qaram davlatlar haqida batafsil ma'lumotlar, geoghrafik statistika va chegaradosh aloqalarni o'rganishga mo'ljallangan zamonaviy va ta'limiy veb-platforma.

Ushbu platforma dunyo davlatlarini tezkor qidirish, qit'alar bo'yicha saralash, turli mezonlar bo'yicha tartiblash hamda o'ziga yoqqan davlatlarni "Sevimlilar" ro'yxatiga qo'shish imkoniyatini taqdim etadi. Foydalanuvchilar o'zbek, ingliz va rus tillarini tanlashlari mumkin.

---

## 🚀 Texnologiyalar va Imkoniyatlar

- **React 19 & Vite**: Juda tez yuklanuvchi, eng so'nggi standartlarga asoslangan Single Page Application.
- **TypeScript**: To'liq static tipleashtirish va xavfsiz arxitektura.
- **Tailwind CSS v4**: Minimalist, berto-uslubidagi yuqori kontrastli zamonaviy responsive dizayn.
- **REST Countries API**: Davlat bayroqlari, gerblari, aholisi, mayдони, poytaxtlari va chegaralari haqida real vaqtda ma'lumot olish.
- **Dual-Mode Sync (localStorage Favorites)**: Istalgan sahifada davlatlarni yoqtirish va bir zumda favorite ro'yxatni sinxronlashtirish.
- **Multilingual Support**: To'liq o'zbekcha (UZ), inglizcha (EN), va ruscha (RU) tillarni qo'llab-quvvatlash.
- **Debounced Search**: Qidiruv satridagi ortiqcha qayta yuklanishlarni oldini oluvchi debounser xizmati.

---

## 📁 Papka Tuzilmasi (Folder Structure)

Loyiha quyidagi eng qat'iy va optimal modulli tuzilma asosida yaratildi:

```text
/src
├── App.tsx                     # Dastur kirish qatori va Router sozlari
├── main.tsx                    # React mounting nuqtasi
├── index.css                   # Global Tailwind CSS importlari va fontlar
│
├── types/
│   └── index.ts                # TypeScript ma'lumotlar strukturalari va api interfeyslari
│
├── lib/
│   └── api.ts                  # REST Countries API fetcher-i va kesh-tizimi
│
├── utils/
│   ├── formatters.ts           # Aholi soni, maydon o'lchami formatterlari
│   └── translations.ts         # UZ, EN, RU tillari uchun tarjimon lug'ati
│
├── hooks/
│   ├── useFavorites.ts         # LocalStorage bilan sinxron yangilanuvchi favorites hook-i
│   └── useDebounce.ts          # Kadr-tezligini tushirmaslik uchun debounced search xizmati
│
└── components/
    ├── Loading.tsx             # Silliq spinner animatsiyasi bilan yuklanish sahifasi
    ├── ErrorMessage.tsx        # Qayta yuklash tugmasi bilan xatolik sahifasi
    ├── SearchBar.tsx           # Matnni oson o'chiruvchi qidiruv satri
    ├── RegionFilter.tsx        # Mobil va desktop moslashtirilgan qit'alarni filterlash tugmalari
    ├── SortDropdown.tsx        # Aholi, maydon va nom bo'yicha saralash
    ├── FavoriteButton.tsx      # Animatsion yurakcha shaklidagi favorite tugmasi
    ├── StatCard.tsx            # Aholi, maydon, valyuta va tillar uchun alohida vidjet widget
    ├── BorderCountry.tsx       # Chegaradosh mamlakatlarga yo'naltiruvchi maxsus havolalar
    ├── CountryCard.tsx         # Davlat bayrog'i, nomi va statistikasi bor asosiy karta
    ├── CountriesClient.tsx     # Qidiruv, filter, saralash bento-uslubidagi boshqaruv paneli
    ├── HomeView.tsx            # Bosh sahifa (Home Page)
    └── FavoritesView.tsx       # Yoqtirilgan davlatlar ro'yxati (Favorites Page)
```

---

## 🛠️ Loyihani Mahalliy Ishga Tushirish

Loyihani o'z kompyuteringizda ishga tushirish uchun quyidagi buyruqlarni ketma-ket bajaring:

1. **Paketlarni o'rnatish**:
   ```bash
   npm install
   ```

2. **Dasturni rivojlantirish (dev) rejimida yoqish**:
   ```bash
   npm run dev
   ```
   Dastur avtomatik ravishda `http://localhost:3000` manzilida ishga tushadi.

3. **Production build yaratish**:
   ```bash
   npm run build
   ```

---

## 🌍 Vercel & GitHub Deploy

Bu loyiha har qanday server yoki hosting muhitida, ayniqsa **Vercel** va **GitHub Pages** platformalarida mukammal ishlash uchun moslashtirilgan.
HashRouter-ga asoslanganligi tufayli sahifani refresh qilinganda 404 xatosi chiqmaydi va xavfsiz boshqariladi.

---

Shu kabi yuqori darajadagi dasturlash loyihalari uchun rahmat! Kodlar production-ready holatda yozildi va TypeScript xatolaridan to'liq xoli.
