/*
  Mock data & utilities for the SMP Foto-Video learning app.
  NOTE: This is frontend-only mock. Will be replaced with real backend later.
*/

// ------- Modules, Lessons, and Quizzes -------
export const modules = [
  {
    id: "foto-dasar",
    title: "Dasar Fotografi",
    color: "teal",
    description:
      "Pelajari tiga pilar fotografi: Aperture (bukaan), Shutter Speed (kecepatan), dan ISO (sensitivitas).",
    lessons: [
      {
        id: "aperture",
        title: "Aperture (Bukaan)",
        minutes: 6,
        content:
          "Aperture menentukan seberapa besar bukaan lensa. Nilai f kecil (f/1.8) = bukaan lebar = latar belakang blur (bokeh). Nilai f besar (f/11) = bukaan sempit = latar belakang lebih tajam.",
      },
      {
        id: "shutter",
        title: "Shutter Speed",
        minutes: 6,
        content:
          "Shutter speed adalah durasi sensor menerima cahaya. Cepat (1/1000) membekukan gerakan, lambat (1/15) menghasilkan motion blur. Gunakan tripod saat speed lambat.",
      },
      {
        id: "iso",
        title: "ISO",
        minutes: 5,
        content:
          "ISO mengatur sensitivitas sensor. ISO rendah (100-200) = kualitas bersih. ISO tinggi (1600+) = lebih terang namun berisik (noise).",
      },
    ],
    quiz: {
      questions: [
        {
          id: 1,
          question: "Apa fungsi utama aperture dalam fotografi?",
          options: [
            "Menentukan seberapa lebar bukaan lensa",
            "Mengatur kecepatan rana",
            "Menentukan sensitivitas sensor",
            "Mengubah panjang fokus lensa",
          ],
          answerIndex: 0,
          explanation:
            "Aperture mengontrol lebar bukaan lensa (f-number) yang memengaruhi kedalaman bidang dan jumlah cahaya.",
        },
        {
          id: 2,
          question:
            "Jika ingin membekukan gerakan pemain bola, pengaturan apa yang paling membantu?",
          options: ["Shutter speed cepat", "Aperture kecil", "ISO rendah", "White balance dingin"],
          answerIndex: 0,
          explanation: "Shutter speed cepat (mis. 1/1000) membekukan gerakan subjek cepat.",
        },
        {
          id: 3,
          question: "Konsekuensi utama menaikkan ISO sangat tinggi adalah ...",
          options: ["Gambar lebih gelap", "Gambar lebih terang", "Noise meningkat", "Gambar jadi blur"],
          answerIndex: 2,
          explanation: "ISO tinggi menambah terang tapi meningkatkan noise (bintik/kerusakan detail).",
        },
      ],
    },
  },
  {
    id: "komposisi",
    title: "Komposisi Foto",
    color: "orange",
    description:
      "Atur elemen visual agar foto lebih kuat: Rule of Thirds, Leading Lines, dan Framing.",
    lessons: [
      {
        id: "thirds",
        title: "Rule of Thirds",
        minutes: 5,
        content:
          "Bayangkan grid 3x3. Letakkan subjek pada garis atau titik pertemuan grid agar komposisi lebih menarik.",
      },
      {
        id: "leading",
        title: "Leading Lines",
        minutes: 5,
        content:
          "Gunakan garis (jalan, pagar, bayangan) untuk mengarahkan mata penonton menuju subjek utama.",
      },
      {
        id: "framing",
        title: "Framing",
        minutes: 4,
        content:
          "Bingkai subjek dengan elemen sekitar (pintu, jendela, dahan) untuk fokus dan kedalaman.",
      },
    ],
    quiz: {
      questions: [
        {
          id: 1,
          question: "Apa manfaat Rule of Thirds?",
          options: [
            "Meningkatkan ketajaman",
            "Membuat komposisi lebih seimbang dan menarik",
            "Mengurangi noise",
            "Menciptakan motion blur",
          ],
          answerIndex: 1,
          explanation: "Rule of Thirds membantu komposisi terasa alami dan enak dilihat.",
        },
        {
          id: 2,
          question: "Contoh leading lines adalah ...",
          options: ["Langit biru", "Garis zebra cross", "Awan", "Rumput"],
          answerIndex: 1,
          explanation:
            "Garis zebra cross mengarahkan mata penonton ke arah tertentu dalam foto.",
        },
        {
          id: 3,
          question: "Framing digunakan untuk ...",
          options: [
            "Meningkatkan cahaya",
            "Menambah saturasi",
            "Memfokuskan perhatian pada subjek",
            "Mempercepat shutter",
          ],
          answerIndex: 2,
          explanation: "Framing menekankan subjek dan menambah kedalaman pada foto.",
        },
      ],
    },
  },
  {
    id: "video-dasar",
    title: "Videografi Dasar",
    color: "teal",
    description:
      "Kenali jenis shot, framing, dan gerakan kamera untuk video sederhana yang enak ditonton.",
    lessons: [
      {
        id: "shots",
        title: "Jenis Shot",
        minutes: 6,
        content:
          "Wide, Medium, Close-Up. Pilih shot untuk menyampaikan informasi dan emosi yang berbeda.",
      },
      {
        id: "framing",
        title: "Framing Video",
        minutes: 6,
        content:
          "Pastikan kepala tidak terpotong, beri headroom secukupnya, dan jaga horizon tetap lurus.",
      },
      {
        id: "movement",
        title: "Gerakan Kamera",
        minutes: 5,
        content:
          "Pan, Tilt, Dolly. Latih gerakan halus. Gunakan tripod atau gimbal jika ada.",
      },
    ],
    quiz: {
      questions: [
        {
          id: 1,
          question: "Close-Up shot berguna untuk ...",
          options: [
            "Menunjukkan lingkungan luas",
            "Menonjolkan ekspresi dan detail wajah",
            "Menambah depth of field",
            "Merekam suara lebih jelas",
          ],
          answerIndex: 1,
          explanation:
            "Close-Up fokus pada detail dan ekspresi, membuat emosi lebih terasa.",
        },
        {
          id: 2,
          question: "Headroom dalam framing adalah ...",
          options: [
            "Jarak ruang kosong di atas kepala subjek",
            "Jarak kamera ke subjek",
            "Ruang pada sisi kiri",
            "Ruang pada sisi kanan",
          ],
          answerIndex: 0,
          explanation: "Headroom yang pas membuat framing terasa nyaman.",
        },
        {
          id: 3,
          question: "Untuk gerakan kamera lebih stabil, kamu bisa ...",
          options: [
            "Gunakan shutter lambat",
            "Gunakan tripod atau gimbal",
            "Naikkan ISO",
            "Turunkan white balance",
          ],
          answerIndex: 1,
          explanation: "Tripod/gimbal membantu gerakan kamera lebih halus dan stabil.",
        },
      ],
    },
  },
];

export function getModules() {
  return modules;
}

export function getModuleById(id) {
  return modules.find((m) => m.id === id);
}

export function getQuizByModule(id) {
  const mod = getModuleById(id);
  return mod?.quiz || { questions: [] };
}

// ------- Local Storage Helpers (mock persistence) -------
const LS_KEYS = {
  PROGRESS: "smpfv_progress",
  CHAT: "smpfv_chat",
  PROJECTS: "smpfv_projects",
  LIKES: "smpfv_likes",
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(LS_KEYS.PROGRESS);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

export function saveProgress(progress) {
  localStorage.setItem(LS_KEYS.PROGRESS, JSON.stringify(progress));
}

export function loadChat() {
  try {
    const raw = localStorage.getItem(LS_KEYS.CHAT);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveChat(chat) {
  localStorage.setItem(LS_KEYS.CHAT, JSON.stringify(chat));
}

// ------- AI Tutor Mock -------
export function askTutorMock(message, history = []) {
  const lower = message.toLowerCase();
  let reply = "Aku Tutor Foto-Video! Coba ceritakan apa yang kamu mau pelajari.";

  if (lower.includes("aperture") || lower.includes("bukaan")) {
    reply =
      "Aperture mengatur seberapa lebar lensa terbuka (f-number). f kecil (f/1.8) = latar belakang blur, f besar (f/11) = latar tajam. Coba foto objek dekat dengan f/2.8 untuk bokeh!";
  } else if (lower.includes("shutter")) {
    reply =
      "Shutter speed adalah durasi sensor menerima cahaya. 1/1000 membekukan gerakan, 1/15 memberi efek blur. Untuk olahraga, mulai dari 1/500 ya!";
  } else if (lower.includes("iso")) {
    reply =
      "ISO mengatur sensitivitas. Semakin tinggi, gambar makin terang tapi noise meningkat. Mulai dari ISO 100-400 di kondisi terang.";
  } else if (lower.includes("komposisi") || lower.includes("thirds") || lower.includes("framing")) {
    reply =
      "Untuk komposisi: gunakan Rule of Thirds dengan menaruh subjek di titik grid. Tambahkan framing (pintu/jendela) agar fokus ke subjek.";
  } else if (lower.includes("video") || lower.includes("shot") || lower.includes("framing video")) {
    reply =
      "Dalam video, pilih jenis shot (Wide/Medium/Close-Up) sesuai cerita. Jaga headroom dan horizon. Pakai tripod untuk gerakan halus.";
  } else if (lower.includes("kuis")) {
    reply =
      "Siap! Buka halaman kuis di modul yang kamu pilih, kerjakan tiga soal, aku akan bantu jelaskan jawabannya setelah itu.";
  } else if (lower.includes("halo") || lower.includes("hai") || lower.includes("hello")) {
    reply =
      "Halo! Aku siap bantu belajar fotografi dan videografi. Mau mulai dari dasar atau komposisi?";
  } else {
    const lastUser = [...history].reverse().find((m) => m.role === "user");
    if (lastUser?.content?.toLowerCase().includes("aperture")) {
      reply = "Ingat, f-number kecil = bukaan lebar = bokeh. Coba bandingkan f/2.8 vs f/8 ya!";
    } else {
      reply =
        "Pertanyaan bagus! Coba jelaskan situasi fotonya (dalam/luar ruangan, objek bergerak/tidak), nanti aku bantu atur Aperture, Shutter, dan ISO.";
    }
  }

  return new Promise((resolve) => {
    setTimeout(() => resolve({ role: "assistant", content: reply }), 700);
  });
}

// ------- Tantangan Mingguan (mock) -------
export const challenges = [
  {
    id: "week-rule-of-thirds",
    week: "Minggu 1",
    title: "Rule of Thirds",
    brief: "Ambil foto dengan subjek di titik grid 3x3 agar tampak seimbang.",
    tips: [
      "Aktifkan grid pada kamera HP kamu",
      "Letakkan subjek pada persilangan garis",
      "Jaga horizon tetap lurus",
    ],
    color: "teal",
  },
  {
    id: "week-leading-lines",
    week: "Minggu 2",
    title: "Leading Lines",
    brief: "Gunakan garis jalan/jembatan untuk mengarahkan mata ke subjek.",
    tips: ["Cari pola garis", "Ambil posisi rendah", "Uji sudut kiri/kanan"],
    color: "orange",
  },
  {
    id: "week-framing",
    week: "Minggu 3",
    title: "Framing",
    brief: "Bingkai subjek dengan pintu, jendela, atau dahan pohon.",
    tips: ["Cari bingkai alami", "Jaga fokus pada subjek", "Perhatikan cahaya"],
    color: "teal",
  },
];

function genId() {
  return `p_${Date.now()}_${Math.floor(Math.random()*10000)}`;
}

export function loadProjects() {
  try {
    const raw = localStorage.getItem(LS_KEYS.PROJECTS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveProjects(list) {
  localStorage.setItem(LS_KEYS.PROJECTS, JSON.stringify(list));
}

export function loadLikes() {
  try {
    const raw = localStorage.getItem(LS_KEYS.LIKES);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch (e) {
    return new Set();
  }
}

function saveLikes(set) {
  localStorage.setItem(LS_KEYS.LIKES, JSON.stringify([...set]));
}

export function toggleLike(projectId) {
  const liked = loadLikes();
  let isLiked = false;
  if (liked.has(projectId)) {
    liked.delete(projectId);
    isLiked = false;
  } else {
    liked.add(projectId);
    isLiked = true;
  }
  saveLikes(liked);

  const projects = loadProjects();
  const idx = projects.findIndex((p) => p.id === projectId);
  if (idx >= 0) {
    const p = projects[idx];
    const nextCount = Math.max(0, (p.likeCount || 0) + (isLiked ? 1 : -1));
    projects[idx] = { ...p, likeCount: nextCount };
    saveProjects(projects);
  }
  return isLiked;
}

export function addProject({ challengeId, title, imageUrl, caption, author }) {
  const list = loadProjects();
  const doc = {
    id: genId(),
    challengeId,
    title,
    imageUrl,
    caption,
    author,
    likeCount: 0,
    createdAt: new Date().toISOString(),
  };
  list.unshift(doc);
  saveProjects(list);
  return doc;
}