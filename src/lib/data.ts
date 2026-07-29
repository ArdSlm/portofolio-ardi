// Data utama CV Ardi Salim. Semua komponen portofolio membaca dari file ini.

export const personalInfo = {
  name: "Ardi Salim",
  title: "Automation Engineering Technology Student",
  tagline: "Merancang sistem cerdas dari embedded systems hingga web modern.",
  shortBio:
    "Mahasiswa Teknologi Rekayasa Otomasi semester 6 di Universitas Diponegoro. Saya menyukai tantangan yang menggabungkan hardware dan software—dari pemrograman mikrokontroler hingga desain PCB dan computer vision. Aktif di dunia robotika dan selalu excited untuk belajar hal baru.",
  location: "Tasikmalaya, Jawa Barat",
  email: "salimardi063@gmail.com",
  phone: "082117291157",
  linkedin: "https://www.linkedin.com/in/ardi-salim-b58226386/",
  github: "https://github.com/ArdSlm",
  cvUrl: "/CV_ARDI_SALIM.pdf",
  university: "Universitas Diponegoro",
  major: "Teknologi Rekayasa Otomasi",
  semester: 6,
};

export const education = [
  {
    institution: "Universitas Diponegoro",
    degree: "Sarjana Terapan (D4) Teknologi Rekayasa Otomasi",
    period: "2023 – Sekarang",
    location: "Semarang, Jawa Tengah",
    description:
      "Fokus pada sistem otomasi industri, embedded systems, robotika, dan instrumentasi.",
  },
  {
    institution: "MAN 2 Tasikmalaya",
    degree: "IPA / Ilmu Pengetahuan Alam",
    period: "2020 – 2023",
    location: "Tasikmalaya, Jawa Barat",
    description:
      "Aktif di ekskul robotika dan meraih berbagai prestasi di bidang sains dan teknologi.",
  },
];

export const experiences = [
  {
    id: 1,
    company: "Laboratorium Embedded Systems – UNDIP",
    role: "Asisten Praktikum",
    period: "Januari 2026 – Sekarang",
    location: "Semarang, Jawa Tengah",
    type: "Academic",
    bullets: [
      "Mendampingi dan membimbing mahasiswa dalam sesi praktikum pemrograman mikrokontroler ESP32 dan Arduino.",
      "Membantu mahasiswa memahami konsep integrasi elektronik dan troubleshooting hardware.",
      "Menyusun modul praktikum dan panduan teknis untuk memudahkan proses belajar.",
      "Memastikan keselamatan dan ketertiban laboratorium selama sesi berlangsung.",
    ],
  },
  {
    id: 2,
    company: "Undip Robotic Development Center (URDC)",
    role: "Electrical Staff – ASV & AUV Team",
    period: "2023 – Sekarang",
    location: "Semarang, Jawa Tengah",
    type: "Organization",
    bullets: [
      "Merancang dan mengintegrasikan sistem kelistrikan untuk robot kapal permukaan otonom (ASV).",
      "Berkontribusi pada tim robot bawah air otonom (AUV) dalam aspek elektronika dan sistem kontrol.",
      "Tim ASV meraih Juara 1 kategori Funrace pada kompetisi 2025.",
      "Berkolaborasi lintas divisi dalam pengembangan robot kompetisi tingkat nasional.",
    ],
  },
  {
    id: 3,
    company: "HIMATRO SV UNDIP",
    role: "Kepala Divisi Akademik dan Pengembangan",
    period: "April 2024 – Maret 2026",
    location: "Semarang, Jawa Tengah",
    type: "Organization",
    bullets: [
      "Memimpin divisi akademik dalam merancang dan melaksanakan program pengembangan anggota.",
      "Mengkoordinasikan kegiatan seminar, workshop, dan pelatihan teknis untuk mahasiswa prodi.",
      "Membangun budaya belajar yang kolaboratif dan mendorong prestasi akademik anggota himpunan.",
      "Mengelola tim dan memastikan program berjalan sesuai target semester.",
    ],
  },
  {
    id: 4,
    company: "SMP Islam Hidayatullah",
    role: "Mentor Ekskul Robotika",
    period: "April 2026",
    location: "Semarang, Jawa Tengah",
    type: "Mentoring",
    bullets: [
      "Melatih siswa SMP dalam konsep dasar robotika dan pemrograman mikrokontroler.",
      "Membimbing siswa membangun robot sederhana sebagai media pembelajaran STEM.",
    ],
  },
  {
    id: 5,
    company: "SMP Al-Madinah",
    role: "Mentor Ekskul Robotika",
    period: "Desember 2025 – Januari 2026",
    location: "Semarang, Jawa Tengah",
    type: "Mentoring",
    bullets: [
      "Mengajarkan dasar-dasar robotika kepada siswa SMP secara praktis dan menyenangkan.",
      "Mendorong minat siswa terhadap teknologi dan engineering sejak dini.",
    ],
  },
  {
    id: 6,
    company: "MAN 2 Tasikmalaya",
    role: "Mentor Ekskul Robotika",
    period: "Juli – September 2025",
    location: "Tasikmalaya, Jawa Barat",
    type: "Mentoring",
    bullets: [
      "Membimbing ekstrakurikuler robotika di almamater sendiri.",
      "Mempersiapkan tim robotika sekolah untuk mengikuti kompetisi tingkat daerah.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    name: "Sistem Stamping Otomatis",
    description:
      "Sistem kontrol berbasis ESP32 untuk mekanisme stamping dan konveyor otomatis. Mengintegrasikan sensor, aktuator, dan antarmuka web untuk monitoring real-time.",
    period: "April 2026",
    techStack: ["ESP32", "C/C++", "FreeRTOS", "Web Server", "HTML/CSS/JS"],
    role: "Hardware & Software Engineer",
    category: "Embedded",
    featured: true,
    demoUrl: null,
    githubUrl: null,
    image: "/projects/stamping-otomatis.svg",
    imageAlt: "Preview visual Sistem Stamping Otomatis",
    isPlaceholder: true,
  },
  {
    id: 2,
    name: "Desain PCB Line Follower Robot",
    description:
      "Perancangan PCB menggunakan EasyEDA untuk robot line follower dengan jalur yang dioptimasi untuk keandalan sinyal dan efisiensi ruang.",
    period: "Maret 2026",
    techStack: ["EasyEDA", "Eagle", "PCB Design"],
    role: "PCB Designer",
    category: "Hardware",
    featured: true,
    demoUrl: null,
    githubUrl: null,
    image: "/projects/pcb-line-follower.svg",
    imageAlt: "Preview visual Desain PCB Line Follower Robot",
    isPlaceholder: true,
  },
  {
    id: 3,
    name: "Monitoring Tangki Air & Kontrol Kipas IoT",
    description:
      "Sistem IoT berbasis sensor ultrasonik dan DHT22 untuk monitoring level air dan kontrol kipas secara otomatis. Data ditampilkan melalui dashboard web.",
    period: "April 2025",
    techStack: ["ESP8266", "Arduino IDE", "IoT", "HTML/CSS", "Sensor"],
    role: "Embedded Systems Developer",
    category: "IoT",
    featured: true,
    demoUrl: null,
    githubUrl: null,
    image: "/projects/monitoring-tangki.svg",
    imageAlt: "Preview visual Monitoring Tangki Air dan Kontrol Kipas IoT",
    isPlaceholder: true,
  },
  {
    id: 4,
    name: "Desain & Fabrikasi PCB Full Wave Rectifier",
    description:
      "Merancang PCB untuk rangkaian penyearah gelombang penuh (full wave rectifier) dan melakukan fabrikasi fisiknya sebagai project praktikum elektronika.",
    period: "Mei 2024",
    techStack: ["EasyEDA", "PCB Fabrication", "Electronics"],
    role: "Electronics Designer",
    category: "Hardware",
    featured: false,
    demoUrl: null,
    githubUrl: null,
    image: "/projects/full-wave-rectifier.svg",
    imageAlt: "Preview visual Desain dan Fabrikasi PCB Full Wave Rectifier",
    isPlaceholder: true,
  },
  {
    id: 5,
    name: "Kontrol Motor PID dengan Arduino",
    description:
      "Implementasi algoritma PID untuk kontrol kecepatan motor DC menggunakan Arduino, dengan tuning parameter secara manual dan monitoring serial.",
    period: "September 2024",
    techStack: ["Arduino", "C++", "PID Control", "Motor Driver"],
    role: "Control Systems Engineer",
    category: "Embedded",
    featured: false,
    demoUrl: null,
    githubUrl: null,
    image: "/projects/kontrol-motor-pid.svg",
    imageAlt: "Preview visual Kontrol Motor PID dengan Arduino",
    isPlaceholder: true,
  },
  {
    id: 6,
    name: "Roboteam MAN 2 Tasikmalaya",
    description:
      "Pengembangan robot transporter dan line follower dalam tim ekskul robotika sekolah, ikut serta dalam berbagai kompetisi robotika tingkat daerah.",
    period: "2020 – 2023",
    techStack: ["Arduino", "C++", "Sensor", "Robot Mechanics"],
    role: "Team Member & Developer",
    category: "Embedded",
    featured: false,
    demoUrl: null,
    githubUrl: null,
    image: "/projects/roboteam.svg",
    imageAlt: "Preview visual Roboteam MAN 2 Tasikmalaya",
    isPlaceholder: true,
  },
];

export const skills = {
  "Embedded Systems": [
    "C",
    "C++",
    "Arduino IDE",
    "ESP32",
    "ESP8266",
    "FreeRTOS",
    "Mikrokontroler",
  ],
  "Hardware & PCB": [
    "EasyEDA",
    "Eagle",
    "Fritzing",
    "PCB Design & Fabrication",
    "Elektronika",
  ],
  "Industrial Automation": [
    "Basic PLC Omron",
    "Basic SCADA",
    "Pneumatik",
    "Hidraulik",
  ],
  "Software & Tools": ["MATLAB", "SolidWorks", "Microsoft Office", "Python"],
  "Web & Programming": [
    "Python",
    "Web Development (Dasar)",
    "Computer Vision",
  ],
  "Soft Skills": [
    "Komunikasi",
    "Kerja Tim",
    "Kepemimpinan",
    "Problem Solving",
    "Adaptabilitas",
  ],
};

export const notes = [
  {
    id: 1,
    title: "Studi Kasus: Membangun Sistem Stamping Otomatis dengan ESP32",
    excerpt:
      "Perjalanan membangun sistem kontrol konveyor dan stamping otomatis—dari pemilihan hardware, desain rangkaian, hingga programming FreeRTOS untuk multi-task real-time.",
    category: "Embedded Systems",
    emoji: "⚡",
    readTime: "8 menit",
  },
  {
    id: 2,
    title: "Catatan Belajar: PID Controller dari Teori ke Praktik Arduino",
    excerpt:
      "Penjelasan intuitif tentang bagaimana algoritma PID bekerja, kenapa tuning itu tricky, dan pengalaman implementasinya untuk kontrol motor DC dengan Arduino.",
    category: "Control Systems",
    emoji: "🎛️",
    readTime: "6 menit",
  },
  {
    id: 3,
    title: "Pengalaman Desain PCB Pertama: Kesalahan yang Saya Buat",
    excerpt:
      "Dari layout yang salah hingga jejak sinyal yang tidak optimal—ini adalah hal-hal yang saya pelajari dari pengalaman mendesain PCB pertama saya menggunakan EasyEDA.",
    category: "Hardware",
    emoji: "🔌",
    readTime: "5 menit",
  },
  {
    id: 4,
    title: "IoT Praktis: Monitoring Tangki Air dengan ESP8266 dan Sensor Ultrasonik",
    excerpt:
      "Tutorial dan refleksi dari project IoT monitoring tangki air—bagaimana sensor ultrasonik bekerja, cara integrasi DHT22, dan membangun dashboard web sederhana.",
    category: "IoT",
    emoji: "🌐",
    readTime: "7 menit",
  },
  {
    id: 5,
    title: "Hal yang Saya Pelajari sebagai Asisten Praktikum Embedded Systems",
    excerpt:
      "Menjadi asisten praktikum bukan hanya mengajar—ini tentang belajar cara menjelaskan konsep teknis dengan cara yang mudah dipahami dan membantu orang lain berkembang.",
    category: "Refleksi",
    emoji: "📚",
    readTime: "4 menit",
  },
  {
    id: 6,
    title: "Computer Vision dengan Python: Dari Teori ke Deteksi Objek",
    excerpt:
      "Eksplorasi awal computer vision menggunakan Python dan OpenCV—bagaimana saya mulai, apa yang menantang, dan potensinya dalam dunia otomasi industri.",
    category: "Software",
    emoji: "👁️",
    readTime: "6 menit",
  },
];

export const featuredWork = [
  {
    id: 1,
    title: "Juara 1 Funrace 2025 – ASV Team URDC",
    description:
      "Bersama tim URDC, kami berhasil meraih juara 1 kategori Funrace 2025 untuk robot kapal permukaan otonom. Saya berkontribusi pada sistem kelistrikan dan integrasi elektronika kapal.",
    emoji: "🏆",
    type: "Achievement",
  },
  {
    id: 2,
    title: "Sistem Stamping Otomatis – ESP32 + FreeRTOS",
    description:
      "Project paling kompleks yang saya kerjakan: sistem otomasi stamping dengan konveyor yang dikontrol mikrokontroler, menggunakan FreeRTOS untuk manajemen task real-time dan web server untuk monitoring.",
    emoji: "🤖",
    type: "Project",
  },
  {
    id: 3,
    title: "Kepala Divisi Akademik HIMATRO SV UNDIP",
    description:
      "Selama dua tahun memimpin divisi akademik himpunan mahasiswa, saya mengelola program pengembangan, mengkoordinasikan workshop teknis, dan membangun ekosistem belajar yang suportif.",
    emoji: "🎓",
    type: "Leadership",
  },
];

export const socialLinks = {
  email: "salimardi063@gmail.com",
  phone: "082117291157",
  linkedin: "https://www.linkedin.com/in/ardi-salim-b58226386/",
  github: "https://github.com/ArdSlm",
};
