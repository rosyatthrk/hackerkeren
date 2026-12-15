// ========================================================
// 1. KONFIGURASI UTAMA (EDIT PESAN & FOTO DI SINI)
// ========================================================
const CREDENTIALS = {
  user: "HACKER",
  pass: "HACKER"
};

// ✏️ EDIT PESAN TERAKHIR KAMU SENDIRI DI DALAM TANDA BACKTICK (` ... `) DI BAWAH INI:
const FINAL_FAREWELL_TEXT = `Makasih ya sudah mau buka dan baca semuanya sampai titik ini.

Sebelum itu maaf ga kasih foto yang bagus' foto nya kurang' dan pasti nya kurang lengkap.

Aku mau bilang : setelah ini, aku sudah nggak mau isengin kamu lagi. Bukan karena marah atau kecewa, tapi karena aku sadar kamu butuh ruang seluas-luasnya buat belajar dan fokus mengejar masa depanmu.

jadi aku minta tolong jangan tmbah menarik ya, jangan senyum kalo ketemu, jangan judes juga, pokok nya kalo ketemu tutup muka aja.

dan aku minta cuma satu sering' live tiktok ya, up story, follwo aku ya biar aku bisa liat dari super jauhhh dan kalo aku nonton mau palkai real akun atau fake.

sapa aku dengan nama "HACKER" ya jangan sebut nama asli.

Ke depannya kita mungkin bakal jadi jauh lebih jarang ketemu, bahkan mungkin nggak akan ketemu. lagi kecuali karena ketidaksengajaan. Jadi aku juga sudah nggak mau ngarep apa-apa lagi.

Makasih banyak untuk semua pengalaman, cerita, dan pelajaran berharganya. Makasih untuk semuanya. Tetap jadi Kak Hacker yang hebat ya! 🤍`;


// Daftar 20+ Foto untuk Digicam & Photo Booth
const ALL_PHOTOS = [
  { src: "./img/foto1.jpg", caption: "DUO INI ✨" },
  { src: "./img/foto2.jpg", caption: "SANG HACKER" },
  { src: "./img/foto3.jpg", caption: "INTEL EXO " },
  { src: "./img/foto4.jpg", caption: "KOOR DI TENGAH" },
  { src: "./img/foto5.jpg", caption: "KONTINGEN GABREZZ" },
  { src: "./img/foto6.jpg", caption: "ALO GYUSS 👐🏻" },
  { src: "./img/foto7.jpg", caption: "AKU OSIS" },
  { src: "./img/foto8.jpg", caption: "APEL MEMORIES" },
  { src: "./img/foto9.jpg", caption: "SENYUM ANDALAN CNTK" },
  { src: "./img/foto10.jpg", caption: "GANGSTERRRRRRRRR" },
  { src: "./img/foto11.jpg", caption: "PERTANDA MAU LULUS NIH" },
  { src: "./img/foto12.jpg", caption: "IHIRRRR" },
  { src: "./img/foto13.jpg", caption: "MECUCU NICH" },
  { src: "./img/foto14.jpg", caption: "APOTIK TUTUP SEHHH" },
  { src: "./img/foto15.jpg", caption: "INI MALAIKAT YA" },
  { src: "./img/foto16.jpg", caption: "BALINES MOMENT" },
  { src: "./img/foto17.jpg", caption: "HAH!! SORE ISTRI DARI MASA ??" },
  { src: "./img/foto18.jpg", caption: "POSE ANDALAN ✌️✌️" },
  { src: "./img/foto19.jpg", caption: "YAH DUO INI LAGI " },
  { src: "./img/foto20.jpg", caption: "KONSUM GROUP ??" },
  { src: "./img/foto22.jpg", caption: "CAPEK YAAA 😮‍💨" },
{ src: "./img/foto23.jpg", caption: "AWWW AWAS AGIT TAKUT DI GIGIT 🥴" }
];

// Teks Auto-Scroll (Setelah Login)
const MONOLOG_LINES = [
  { text: "> ACCESS_GRANTED // Halo AB 5576 MM...", type: "highlight" },
  { text: "Hai, Kak Hacker.", type: "normal" },
  { text: "Gimana ujian praktik senam PJOK hari ini? Pasti capek banget ya fisik sama pikirannya. Istirahat dulu ya sebentar sambil baca tulisan singkat ini.", type: "normal" },
  { text: "Gila sihh senam mu bangus banget tadi aku tanya pak satsu katanya kelas mu sementara paling bagus baju nya juga keren kamu nya minus nya kalo ga di pojok kanan di belakang jadi susah di lihat.", type: "normal" },  
  { text: "Gerakan nya paling serasih unik drama nya juga bagus wow sih mengispirasi sih. ", type: "normal" },
  { text: "Dari jauh aku lihat kamu selalu totalitas di setiap hal yang kamu jalanin, termasuk hari ini.", type: "normal" },
  { text: "Pasti kamu ga liat aku ihirrrrr.", type: "normal" },
  { text: "Sebelum lanjut, ada satu hal kecil yang pengen aku lurusin dulu biar nggak ada yang mengganjal.", type: "normal" },
  {
    text: "Maaf ya, waktu itu aku sempat nggak ngaku. Sebenarnya, cokelat dan susu yang waktu itu ada di motor Vario merah AB 5576 MM sama helm Cargloss-mu... itu dari aku. Maaf karena waktu itu aku belum cukup berani buat bilang jujur.",
    type: "normal"
  },
  { text: "Tenang aja, pesan ini bukan buat nuntut balasan apa-apa kok. Aku cuma pengen nyampein rasa kagum yang selama ini cuma aku simpan sendiri.", type: "normal" },
  {
    text: "Kalau diingat-ingat, awal kenal kita tuh lucu. Dari iseng komen di live TikTok pakai akun samaran, ketemu di satu kontingen classmeet, sampai kejadian motor macet di parkiran malam itu.",
    type: "normal"
  },
  {
    text: "Selama ini aku kagum banget sama kamu. Di tengah padatnya kelas IPA murni, kamu sanggup ngelewatin masa-masa berat dari UTAS, AUD, sampai sekarang ada di titik AGIT—semuanya kamu jalanin bersamaan dengan segudang kesibukan organisasi.",
    type: "highlight"
  },
  {
    text: "Mulai dari aktif di OSIS, sampai bertahan dan megang event EXOTIC selama 2 tahun berturut-turut, bahkan ke depannya dipercaya jadi koordinator. Kamu hebat banget bisa mengkoordinir anggota dan adik-adikmu dengan tenang dan penuh tanggung jawab.",
    type: "normal"
  },
  {
    text: "Melihat seberapa besar dedikasi dan fokusmu sekarang, aku sadar kalau kamu punya mimpi besar yang lagi kamu kejar.",
    type: "farewell"
  },
  { text: "Sebelum arsip ini selesai, ada beberapa potongan momen yang sempat tersimpan...", type: "normal" },
  { text: "Tahan sebentar ya...", type: "highlight" }
];


// ========================================================
// 2. NOTIFIKASI TOAST CUSTOM & KONTROL MUSIK
// ========================================================
let toastTimer = null;
function showToast(msg, duration = 2200) {
  const toast = document.getElementById("customToast");
  toast.textContent = msg;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, duration);
}

let currentAudio = null;
let isMuted = false;

const SONG_TITLES = {
  loginSong: "Sal Priadi - Ayo Kita Pergi Makan",
  mainSong: "Memori Terbaik",
  giftSong: "Sal Priadi - Ayo Kita Pergi Makan",
  finalSong: "Adu Rayu"
};

function updateMusicPill(statusText, playing) {
  document.getElementById("musicIcon").textContent = playing ? "🎵" : "🔇";
  document.getElementById("musicLabel").textContent = statusText;
}

function playSong(audioId, volume = 0.65) {
  ["loginSong", "mainSong", "giftSong", "finalSong"].forEach(id => {
    const a = document.getElementById(id);
    if (a && id !== audioId) {
      a.pause();
      a.currentTime = 0;
    }
  });

  const target = document.getElementById(audioId);
  if (!target) return;

  currentAudio = target;
  target.volume = volume;
  target.muted = isMuted;

  const playPromise = target.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        updateMusicPill(isMuted ? "Muted" : SONG_TITLES[audioId], !isMuted);
      })
      .catch(() => {
        updateMusicPill("Tap di sini untuk nyalakan lagu", false);
      });
  }
}

document.getElementById("musicPill").addEventListener("click", (e) => {
  e.stopPropagation();
  if (!currentAudio) {
    playSong("loginSong", 0.55);
    return;
  }
  if (currentAudio.paused) {
    isMuted = false;
    currentAudio.muted = false;
    currentAudio.play().then(() => {
      updateMusicPill(SONG_TITLES[currentAudio.id], true);
    }).catch(() => {});
  } else {
    isMuted = !isMuted;
    currentAudio.muted = isMuted;
    updateMusicPill(isMuted ? "Muted (Klik untuk nyalakan)" : SONG_TITLES[currentAudio.id], !isMuted);
  }
});

// Pancing lagu login pada klik/ketikan pertama di halaman
let initialTriggered = false;
function triggerFirstAudio() {
  if (!initialTriggered && document.getElementById("loginStage").classList.contains("active")) {
    initialTriggered = true;
    playSong("loginSong", 0.55);
  }
}
document.addEventListener("pointerdown", triggerFirstAudio, { once: true });
document.addEventListener("keydown", triggerFirstAudio, { once: true });


// ========================================================
// 3. INJECT BUKET REALISTIS & MATRIX BACKGROUND
// ========================================================
// RENDER GAMBAR BUKET ASLI (ANTI-DOBEL & PAKAI GAMBAR BUKET-PANDA.PNG)
function renderBouquets() {
  const boothBox = document.getElementById("boothCornerBouquet");
  const giftBox = document.getElementById("mainGiftBouquet");

  const imgHTML = `<img src="./img/buket-panda.png" alt="Buket Congratulations Nadhifa Rachma Magfirah" style="width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 8px 18px rgba(255, 105, 180, 0.45));">`;

  if (boothBox) {
    boothBox.innerHTML = imgHTML;
  }
  if (giftBox) {
    giftBox.innerHTML = imgHTML;
  }
}

function initMatrix() {
  const canvas = document.getElementById("matrixCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const phrase = "nadipah sang hacker ♥ ";
  const fontSize = 15;
  const columns = Math.floor(canvas.width / fontSize);
  const drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -50));

  setInterval(() => {
    ctx.fillStyle = "rgba(7, 7, 10, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = fontSize + "px 'Courier Prime', monospace";

    for (let i = 0; i < drops.length; i++) {
      const charIndex = (drops[i] + i) % phrase.length;
      const char = phrase[charIndex < 0 ? 0 : charIndex];
      ctx.fillStyle = Math.random() > 0.3 ? "#ff69b4" : "#ff1493";
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }, 60);
}

function switchStage(fromId, toId) {
  document.getElementById(fromId).classList.remove("active");
  document.getElementById(toId).classList.add("active");
}

function playShutterSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const bufferSize = ctx.sampleRate * 0.14;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.03));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    noise.connect(filter);
    filter.connect(ctx.destination);
    noise.start();
  } catch (e) {}
}


// ========================================================
// 4. STAGE 1: LOGIN LOGIC (100% BEBAS STUCK)
// ========================================================
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const userVal = document.getElementById("username").value.trim().toUpperCase();
  const passVal = document.getElementById("password").value.trim().toUpperCase();

  if (userVal === CREDENTIALS.user && passVal === CREDENTIALS.pass) {
    initialTriggered = true;
    playSong("mainSong", 0.65);
    showToast("Halo Hacker 👋 Selamat datang, AB 5576 MM ✨", 1800);

    setTimeout(() => {
      switchStage("loginStage", "scrollStage");
      startAutoScroll();
    }, 900);
  } else {
    showToast("❌ Akses Ditolak! Username & password yang aku sematin", 2400);
  }
});


// ========================================================
// 5. STAGE 2 & 3: AUTO-SCROLL -> BLANK HITAM -> FLASH KAMERA
// ========================================================
function startAutoScroll() {
  const container = document.getElementById("autoScrollContent");
  container.innerHTML = "";

  MONOLOG_LINES.forEach(item => {
    const p = document.createElement("p");
    p.textContent = item.text;
    if (item.type === "highlight") p.classList.add("highlight");
    if (item.type === "farewell") p.classList.add("farewell");
    container.appendChild(p);
  });

  // Beri jeda sejenak agar tinggi elemen terhitung akurat
  setTimeout(() => {
    const totalDistance = container.offsetHeight + window.innerHeight;
    const durationMs = (totalDistance / 42) * 1000;

    const anim = container.animate(
      [
        { transform: "translateY(0px)" },
        { transform: `translateY(-${totalDistance}px)` }
      ],
      {
        duration: durationMs,
        easing: "linear",
        fill: "forwards"
      }
    );

    anim.onfinish = () => {
      triggerCameraFlash();
    };
  }, 150);
}

function triggerCameraFlash() {
  switchStage("scrollStage", "cameraStage");

  const camIcon = document.getElementById("cameraIcon");
  const camHint = document.getElementById("cameraHint");
  const flash = document.getElementById("flashOverlay");

  setTimeout(() => {
    camIcon.classList.add("show");
    camHint.classList.add("show");
  }, 1000);

  setTimeout(() => {
    camIcon.classList.add("snap");
  }, 2100);

  setTimeout(() => {
    playShutterSound();
    flash.classList.remove("fade-out");
    flash.style.opacity = "1";

    setTimeout(() => {
      switchStage("cameraStage", "digicamStage");
      initDigicam();
      flash.classList.add("fade-out");
      flash.style.opacity = "0";
    }, 150);
  }, 2500);
}


// ========================================================
// 6. STAGE 4 & 5: DIGICAM PREVIEW & PILIH 5 FOTO PHOTO BOOTH
// ========================================================
let currentPhotoIdx = 0;
let selectedIndices = [];

function initDigicam() {
  updateDigicamView();
}

function updateDigicamView() {
  const photo = ALL_PHOTOS[currentPhotoIdx];
  const imgEl = document.getElementById("digicamImg");
  imgEl.src = photo.src;
  imgEl.onerror = () => {
    imgEl.src = `https://via.placeholder.com/400x300/111/ff69b4?text=Foto+${currentPhotoIdx + 1}`;
  };
  document.getElementById("photoCounter").textContent = `${currentPhotoIdx + 1} / ${ALL_PHOTOS.length}`;
  document.getElementById("digicamCaption").textContent = photo.caption;
}

document.getElementById("prevPhotoBtn").addEventListener("click", () => {
  currentPhotoIdx = (currentPhotoIdx - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length;
  updateDigicamView();
});

document.getElementById("nextPhotoBtn").addEventListener("click", () => {
  currentPhotoIdx = (currentPhotoIdx + 1) % ALL_PHOTOS.length;
  updateDigicamView();
});

document.getElementById("openSelectBtn").addEventListener("click", () => {
  selectedIndices = [];
  updateSelectionUI();
  const grid = document.getElementById("photoGridSelector");
  grid.innerHTML = "";

  ALL_PHOTOS.forEach((photo, idx) => {
    const item = document.createElement("div");
    item.className = "grid-thumb";
    item.innerHTML = `
      <img src="${photo.src}" onerror="this.src='https://via.placeholder.com/150/111/ff69b4?text=${idx+1}'">
      <span class="badge-num"></span>
    `;
    item.addEventListener("click", () => togglePhotoSelect(idx));
    grid.appendChild(item);
  });

  document.getElementById("selectModal").classList.add("show");
});

function togglePhotoSelect(idx) {
  const pos = selectedIndices.indexOf(idx);
  if (pos > -1) {
    selectedIndices.splice(pos, 1);
  } else {
    if (selectedIndices.length >= 5) {
      showToast("Maksimal 5 foto ya Kak! 😉", 1600);
      return;
    }
    selectedIndices.push(idx);
  }
  updateSelectionUI();
}

function updateSelectionUI() {
  document.getElementById("selectedCount").textContent = selectedIndices.length;
  document.getElementById("confirmPrintBtn").disabled = selectedIndices.length !== 5;

  const thumbs = document.querySelectorAll(".grid-thumb");
  thumbs.forEach((thumb, idx) => {
    const order = selectedIndices.indexOf(idx);
    const badge = thumb.querySelector(".badge-num");
    if (order > -1) {
      thumb.classList.add("selected");
      badge.textContent = order + 1;
    } else {
      thumb.classList.remove("selected");
      badge.textContent = "";
    }
  });
}

document.getElementById("cancelSelectBtn").addEventListener("click", () => {
  document.getElementById("selectModal").classList.remove("show");
});

document.getElementById("confirmPrintBtn").addEventListener("click", () => {
  document.getElementById("selectModal").classList.remove("show");
  playShutterSound();

  const stripContainer = document.getElementById("stripPhotosContainer");
  stripContainer.innerHTML = "";

  selectedIndices.forEach(idx => {
    const img = document.createElement("img");
    img.src = ALL_PHOTOS[idx].src;
    img.onerror = () => {
      img.src = `https://via.placeholder.com/200/111/ff69b4?text=Foto+${idx+1}`;
    };
    stripContainer.appendChild(img);
  });

  switchStage("digicamStage", "boothStage");
});


// ========================================================
// 7. STAGE 6: KOTAK KADO, KONFETI & TOMBOL KABUR 3 KALI
// ========================================================
document.getElementById("toGiftStageBtn").addEventListener("click", () => {
  playSong("giftSong", 0.65);
  switchStage("boothStage", "giftStage");
});

let giftOpened = false;
document.getElementById("giftBox").addEventListener("click", () => {
  if (giftOpened) return;
  giftOpened = true;

  document.getElementById("giftLid").classList.add("open");
  setTimeout(() => {
    document.getElementById("giftBoxWrapper").classList.add("hiding");
  }, 350);

  setTimeout(() => {
    document.getElementById("giftBoxWrapper").style.display = "none";
    const reveal = document.getElementById("giftReveal");
    reveal.style.display = "flex";

    launchSideConfetti();

    // Setelah 4 detik buket keluar dari kado, panda datang dari samping mengambil buketnya!
    setTimeout(() => {
      sendPandaToFetchBouquet();
    }, 4000);
  }, 850);
});

function launchSideConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ["#ff69b4", "#ff1493", "#ffffff", "#ffd700", "#ffb6c1", "#87cefa"];
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  for (let i = 0; i < 130; i++) {
    const isLeft = i % 2 === 0;
    particles.push({
      x: isLeft ? centerX - 70 : centerX + 70,
      y: centerY,
      vx: isLeft ? -(Math.random() * 9 + 3) : (Math.random() * 9 + 3),
      vy: -(Math.random() * 10 + 4),
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: Math.random() * 10 - 5
    });
  }

  let frame = 0;
  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.rotation += p.vRot;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    frame++;
    if (frame < 160) requestAnimationFrame(animateConfetti);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animateConfetti();
}

// INTERAKSI: Tombol "Baca Pesan Terakhir" berpindah 3 kali saat diklik (TETAP ADA)
let dodgeCount = 0;
const dodgeMessages = [
  "Eits, kurang cepet Kak Hacker! Coba klik lagi 😜",
  "Wlee pindah lagi! Sekali lagi deh 😂",
  "Oke terakhir nih, abis ini beneran kebuka! 🙈"
];

const toFinalBtn = document.getElementById("toFinalLetterBtn");
const dodgeHint = document.getElementById("dodgeHint");

toFinalBtn.addEventListener("click", () => {
  if (dodgeCount < 3) {
    dodgeHint.textContent = dodgeMessages[dodgeCount];
    dodgeCount++;

    const maxOffsetX = Math.min(110, window.innerWidth * 0.25);
    const randomX = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * maxOffsetX + 45);
    const randomY = -(Math.random() * 65 + 25);

    toFinalBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    return;
  }

  toFinalBtn.style.transform = "translate(0px, 0px)";
  openFinalLetterStage();
});


// ========================================================
// 8. PANDA AMBIL BUKET -> BAWA JALAN -> ENDING KASIH BUKET
// ========================================================
let pandaWalkInterval = null;
let pandaSpeechInterval = null;
let pandaPosX = -100;
let pandaDir = 1;
let isEndingTriggered = false;

function sendPandaToFetchBouquet() {
  if (isEndingTriggered) return;

  const pandaContainer = document.getElementById("walkingPandaContainer");
  const speech = document.getElementById("pandaSpeech");
  const bigBouquet = document.getElementById("mainGiftBouquet");
  const heldBouquet = document.getElementById("pandaHeldBouquet");

  pandaContainer.style.display = "block";
  pandaContainer.style.opacity = "1";
  pandaPosX = -110;
  pandaDir = 1;
  speech.textContent = "Permisi, aku bawain buketnya ya! 🐼";
  speech.style.transform = "scaleX(1)";

  const targetX = window.innerWidth / 2 - 45;
  pandaContainer.style.transition = "transform 1.6s ease-out";
  pandaContainer.style.transform = `translateX(${targetX}px) scaleX(1)`;

  setTimeout(() => {
    if (isEndingTriggered) return;
    if (bigBouquet) bigBouquet.classList.add("taken-by-panda");
    if (heldBouquet) heldBouquet.classList.add("visible");
    speech.textContent = "Dapet! Aku jagain dulu buketnya ya Kak 💐";

    setTimeout(() => {
      if (!isEndingTriggered) {
        startWalkingPandaWithBouquet(targetX);
      }
    }, 900);
  }, 1600);
}

function startWalkingPandaWithBouquet(startX) {
  const pandaContainer = document.getElementById("walkingPandaContainer");
  const speech = document.getElementById("pandaSpeech");
  pandaContainer.style.transition = "none";
  pandaPosX = startX;
  pandaDir = 1;

  const speeches = [
    "Semangat terus ya Kak! 💐🐼",
    "Sukses buat masa depanmu!",
    "Buketnya aku bawain dulu ya ✨",
    "Kak Hacker keren! 🎀"
  ];
  let sIdx = 0;
  pandaSpeechInterval = setInterval(() => {
    sIdx = (sIdx + 1) % speeches.length;
    speech.textContent = speeches[sIdx];
  }, 4200);

  pandaWalkInterval = setInterval(() => {
    pandaPosX += 2.2 * pandaDir;
    if (pandaPosX > window.innerWidth + 80) {
      pandaDir = -1;
    } else if (pandaPosX < -100) {
      pandaDir = 1;
    }
    pandaContainer.style.transform = `translateX(${pandaPosX}px) scaleX(${pandaDir})`;
    speech.style.transform = `scaleX(${pandaDir})`;
  }, 20);
}

function triggerPandaEndingTransition() {
  isEndingTriggered = true;
  if (pandaWalkInterval) clearInterval(pandaWalkInterval);
  if (pandaSpeechInterval) clearInterval(pandaSpeechInterval);

  const pandaContainer = document.getElementById("walkingPandaContainer");
  const speech = document.getElementById("pandaSpeech");
  const heldBouquet = document.getElementById("pandaHeldBouquet");

  pandaContainer.style.display = "block";
  pandaContainer.style.opacity = "1";
  speech.style.transform = "scaleX(1)";
  speech.textContent = "Semangat ya Kak Hacker! Ini buat kamu 💐🐼";

  if (heldBouquet) {
    heldBouquet.classList.add("visible");
    heldBouquet.classList.add("presenting");
  }

  const centerX = window.innerWidth / 2 - 45;
  const centerY = -(window.innerHeight / 2 - 55);

  pandaContainer.style.transition = "transform 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)";
  pandaContainer.style.transform = `translate(${centerX}px, ${centerY}px) scale(2.1)`;

  setTimeout(() => {
    pandaContainer.style.transition = "transform 1.3s ease-in";
    pandaContainer.style.transform = `translate(${centerX}px, ${centerY}px) scale(34)`;
  }, 2200);

  setTimeout(() => {
    spawnThankYouPandas();
    switchStage("finalStage", "thanksStage");

    pandaContainer.style.transition = "opacity 0.7s ease";
    pandaContainer.style.opacity = "0";
    setTimeout(() => {
      pandaContainer.style.display = "none";
    }, 750);
  }, 3500);
}

function spawnThankYouPandas() {
  const thanksStage = document.getElementById("thanksStage");
  if (!thanksStage) return;

  let bgContainer = document.getElementById("thanksPandaBg");
  if (!bgContainer) {
    bgContainer = document.createElement("div");
    bgContainer.id = "thanksPandaBg";
    bgContainer.className = "thanks-panda-bg";
    thanksStage.insertBefore(bgContainer, thanksStage.firstChild);
  }
  bgContainer.innerHTML = "";

  const positions = [
    { top: "6%", left: "6%", delay: "0s" },
    { top: "8%", right: "7%", delay: "0.4s" },
    { top: "24%", left: "16%", delay: "0.8s" },
    { top: "22%", right: "15%", delay: "0.2s" },
    { bottom: "22%", left: "8%", delay: "0.6s" },
    { bottom: "24%", right: "9%", delay: "1.0s" },
    { bottom: "6%", left: "22%", delay: "0.3s" },
    { bottom: "7%", right: "20%", delay: "0.7s" }
  ];

  positions.forEach((pos, index) => {
    const item = document.createElement("div");
    item.className = "bg-panda-item";
    item.style.animationDelay = pos.delay;
    if (pos.top) item.style.top = pos.top;
    if (pos.bottom) item.style.bottom = pos.bottom;
    if (pos.left) item.style.left = pos.left;
    if (pos.right) item.style.right = pos.right;

    const text = index % 2 === 0 ? "Hati-Hati yaaaa see youuu 🐼👋" : "Dadah Kak Hacker! 👋🤍";

    item.innerHTML = `
      <div class="bg-panda-speech">${text}</div>
      <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="128" rx="34" ry="7" fill="rgba(0,0,0,0.35)"/>
        <circle cx="38" cy="34" r="16" fill="#18181f"/>
        <circle cx="102" cy="34" r="16" fill="#18181f"/>
        <ellipse cx="32" cy="92" rx="12" ry="19" fill="#18181f" transform="rotate(22 32 92)"/>
        <ellipse class="panda-waving-arm" cx="114" cy="76" rx="12" ry="20" fill="#18181f"/>
        <ellipse cx="50" cy="118" rx="13" ry="15" fill="#18181f"/>
        <ellipse cx="90" cy="118" rx="13" ry="15" fill="#18181f"/>
        <ellipse cx="50" cy="121" rx="7" ry="6" fill="#ffb6c1" opacity="0.6"/>
        <ellipse cx="90" cy="121" rx="7" ry="6" fill="#ffb6c1" opacity="0.6"/>
        <ellipse cx="70" cy="96" rx="35" ry="30" fill="#ffffff" stroke="#222" stroke-width="2"/>
        <path d="M36 86 Q70 105 104 86" fill="none" stroke="#18181f" stroke-width="11" stroke-linecap="round"/>
        <ellipse cx="70" cy="56" rx="42" ry="35" fill="#ffffff" stroke="#222" stroke-width="2"/>
        <ellipse cx="51" cy="54" rx="12" ry="14" fill="#18181f" transform="rotate(-15 51 54)"/>
        <ellipse cx="89" cy="54" rx="12" ry="14" fill="#18181f" transform="rotate(15 89 54)"/>
        <circle cx="53" cy="52" r="4.5" fill="#ffffff"/>
        <circle cx="87" cy="52" r="4.5" fill="#ffffff"/>
        <ellipse cx="38" cy="66" rx="7" ry="4" fill="#ff7aa2" opacity="0.85"/>
        <ellipse cx="102" cy="66" rx="7" ry="4" fill="#ff7aa2" opacity="0.85"/>
        <ellipse cx="70" cy="63" rx="6" ry="4" fill="#1a1a1a"/>
        <path d="M62 70 Q70 77 78 70" fill="none" stroke="#1a1a1a" stroke-width="2.4" stroke-linecap="round"/>
      </svg>
    `;
    bgContainer.appendChild(item);
  });
}

// ========================================================
// 9. STAGE 7: PESAN PENUTUP AKHIR (JEDA 4 DETIK SETELAH MENTOK)
// ========================================================
function openFinalLetterStage() {
  playSong("finalSong", 0.65);
  switchStage("giftStage", "finalStage");

  const target = document.getElementById("finalTypedMessage");
  const cardBody = document.getElementById("finalCardBody");
  target.innerHTML = "";
  let i = 0;

  function typeFinal() {
    if (i < FINAL_FAREWELL_TEXT.length) {
      target.innerHTML += FINAL_FAREWELL_TEXT.charAt(i) === "\n" ? "<br>" : FINAL_FAREWELL_TEXT.charAt(i);
      cardBody.scrollTop = cardBody.scrollHeight;
      i++;
      setTimeout(typeFinal, 42);
    } else {
      setTimeout(() => {
        triggerPandaEndingTransition();
      }, 4000);
    }
  }
  typeFinal();
}

window.addEventListener("load", () => {
  initMatrix();
  renderBouquets();
});


// ========================================================
// 9. STAGE 7: PESAN PENUTUP AKHIR (JEDA 4 DETIK SETELAH MENTOK)
// ========================================================
function openFinalLetterStage() {
  playSong("finalSong", 0.65);
  switchStage("giftStage", "finalStage");

  const target = document.getElementById("finalTypedMessage");
  const cardBody = document.getElementById("finalCardBody");
  target.innerHTML = "";
  let i = 0;

  function typeFinal() {
    if (i < FINAL_FAREWELL_TEXT.length) {
      target.innerHTML += FINAL_FAREWELL_TEXT.charAt(i) === "\n" ? "<br>" : FINAL_FAREWELL_TEXT.charAt(i);
      cardBody.scrollTop = cardBody.scrollHeight;
      i++;
      setTimeout(typeFinal, 42);
    } else {
      // Sudah mentok selesai diketik -> tunggu 4 detik lalu panda ke tengah layar
      setTimeout(() => {
        triggerPandaEndingTransition();
      }, 4000);
    }
  }
  typeFinal();
}

// Jalankan saat halaman dibuka
window.addEventListener("load", () => {
  initMatrix();
  renderBouquets();
});
