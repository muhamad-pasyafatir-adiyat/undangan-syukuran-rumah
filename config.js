/**
 * =====================================================================
 * KONFIGURASI UNDANGAN SYUKURAN RUMAH
 * =====================================================================
 * Cukup ubah data di file ini jika ada informasi yang ingin disesuaikan.
 */

window.INVITATION_CONFIG = {
  // Nonaktifkan mode pratinjau agar siap langsung dibagikan ke tamu
  isDraftMode: false,
  draftBannerText: "Mode pratinjau: ubah data di",

  // Identitas acara & tuan rumah
  meta: {
    pageTitle: "Undangan Syukuran Rumah — Miftahudin, S.H. & Sufina, S.Pd.",
    labelAtas: "Tasyakuran Rumah Baru",
    headline: "Menempati Rumah Baru dengan Doa & Keberkahan",
    hostDisplay: "Miftahudin, S.H. & Sufina, S.Pd.",
    hostFullNames: "Miftahudin, S.H. & Sufina, S.Pd.",
    hostClosing: "Miftahudin, S.H. & Sufina, S.Pd. beserta Keluarga",
    // Isi path/URL foto rumah jika ingin menampilkan foto asli
    heroImage: "",
  },

  // Teks sapaan & doa pembuka bernuansa Islami
  greeting: {
    bismillah: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
    salutation: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    opening:
      "Alhamdulillah, segala puji bagi Allah Subhanahu wa Ta'ala atas limpahan rahmat, nikmat, dan karunia-Nya. Dengan memohon ridha-Nya, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara syukuran dan doa bersama menempati rumah baru kami.",
    quoteArabic: "رَبِّ أَنْزِلْنِي مُنْزَلًا مُبَارَكًا وَأَنْتَ خَيْرُ الْمُنْزِلِينَ",
    quote:
      "“Ya Tuhanku, tempatkanlah aku pada tempat yang diberkahi, dan Engkau adalah sebaik-baik pemberi tempat.”",
    quoteSource: "QS. Al-Mu'minun: 29",
    closing:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Semoga Allah Subhanahu wa Ta'ala membalas kebaikan dan melangkahkan kita semua dalam keberkahan. Jazakumullahu Khairan Katsiran.",
    closingSalutation: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  },

  // Waktu acara (WITA = +08:00)
  event: {
    title: "Tasyakuran Rumah Baru — Miftahudin, S.H. & Sufina, S.Pd.",
    startISO: "2027-01-23T16:00:00+08:00",
    // Perkiraan selesai untuk kalender & status hitung mundur
    endISO: "2027-01-23T20:00:00+08:00",
    dayName: "Sabtu",
    dateText: "23 Januari 2027",
    timeText: "16.00 WITA – Selesai",
    timezoneLabel: "WITA",
    dressCode: "Busana Muslim / Bebas Rapi & Sopan",
  },

  // Lokasi & titik peta tepat dari tautan Google Maps
  location: {
    placeName: "Perumahan Royal Spring — Cluster Crystal Spring",
    address:
      "Cluster Crystal Spring Blok D5 No. 22, Perumahan Royal Spring, Jl. Desa Moncongloe Lappara Blok D5, RT.1/RW.1, Samata, Kec. Somba Opu, Kab. Gowa, Sulawesi Selatan 92113",
    landmark: "Cluster Crystal Spring Blok D5 No. 22, Perumahan Royal Spring, Samata",
    parkingNote: "Area parkir tersedia di sekitar jalan Cluster Crystal Spring.",
    latitude: -5.1869807,
    longitude: 119.4809808,
    mapZoom: 18,
    // Kosongkan agar peta langsung menancapkan pin tepat di koordinat latitude/longitude di atas
    mapQuery: "",
    googleMapsUrl:
      "https://www.google.com/maps/dir//Jl.+Desa+Moncongloe+Lappara+Blok+D5,+RT.1%2FRW.1,+Samata,+Kec.+Somba+Opu,+Kabupaten+Gowa,+Sulawesi+Selatan+92113/@-5.187046,119.4810274,20z/data=!4m18!1m8!3m7!1s0x2dbee3bb6f6feb33:0x41b7f49a2e53234b!2sJl.+Desa+Moncongloe+Lappara+Blok+D5,+RT.1%2FRW.1,+Samata,+Kec.+Somba+Opu,+Kabupaten+Gowa,+Sulawesi+Selatan+92113!3b1!8m2!3d-5.1869807!4d119.4809808!16s%2Fg%2F11w7q18680!4m8!1m0!1m5!1m1!1s0x2dbee3bb6f6feb33:0x41b7f49a2e53234b!2m2!1d119.4809808!2d-5.1869807!3e9!5m1!1e4?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  },

  // Rangkaian acara
  rundown: [
    {
      time: "16.00 WITA",
      title: "Penyambutan Tamu",
      desc: "Kedatangan keluarga, kerabat, sahabat, dan tetangga sekitar.",
    },
    {
      time: "16.30 WITA",
      title: "Pembukaan & Doa Bersama",
      desc: "Sambutan tuan rumah, pembacaan doa syukur, dan dzikir menempati rumah baru.",
    },
    {
      time: "17.15 WITA",
      title: "Ramah Tamah & Jamuan",
      desc: "Menikmati hidangan syukuran bersama (menyesuaikan waktu shalat).",
    },
    {
      time: "Selesai",
      title: "Penutup",
      desc: "Doa penutup majelis dan ucapan terima kasih kepada para tamu.",
    },
  ],

  // Kontak RSVP & konfirmasi WhatsApp
  contact: {
    whatsappNumber: "6282291205589",
    displayPhone: "0822-9120-5589",
    contactPerson: "Miftahudin, S.H. & Sufina, S.Pd.",
    rsvpDeadline: "20 Januari 2027",
  },

  // Catatan praktis untuk tamu
  notes: [
    {
      label: "Busana / Dress Code",
      value: "Busana muslim atau bebas rapi dan sopan.",
    },
    {
      label: "Akses Lokasi",
      value: "Silakan ikuti tautan Google Maps menuju Cluster Crystal Spring Blok D5 No. 22, Samata.",
    },
    {
      label: "Konfirmasi Kehadiran",
      value: "Mohon konfirmasi sebelum 20 Januari 2027 untuk kelancaran persiapan jamuan.",
    },
    {
      label: "Doa & Kehadiran",
      value: "Kehadiran serta untaian doa Bapak/Ibu/Saudara/i merupakan hadiah terindah bagi kami.",
    },
  ],

  // Fitur Amplop Digital (opsional — set `enabled: true` jika ingin ditampilkan)
  digitalGift: {
    enabled: false,
    title: "Tanda Kasih",
    description:
      "Doa restu Anda merupakan karunia terindah bagi kami. Namun jika Anda ingin memberikan tanda kasih, dapat melalui rekening berikut:",
    accounts: [
      {
        bank: "BSI / Bank Lainnya",
        accountNumber: "0000000000",
        accountHolder: "Miftahudin, S.H.",
      },
    ],
  },

  // Dikosongkan agar tidak ada contoh ucapan fiktif saat dibagikan ke tamu asli
  initialWishes: [],

  // Default nama tamu jika URL tidak memiliki parameter ?to=Nama+Tamu
  defaultGuestName: "Bapak/Ibu/Saudara/i",
};
