const I18N = {
  id: {
    nav_about: "TENTANG",
    nav_gallery: "GALERI",
    nav_frame: "FRAME",
    nav_pricing: "HARGA",
    nav_download: "UNDUH APLIKASI",
    nav_login: "MASUK",
    hero_start: "MULAI",
    hero_sub: "KLIK MULAI UNTUK MENGABADIKAN MOMENMU",
    quota_login: "Masuk",
    corner_left: "BERBASIS WEB",
    corner_center: "GULIR UNTUK MENJELAJAH",
    corner_right: "MULAI GRATIS",
    about_kicker: "TENTANG HUGO",
    about_title: "Photobooth Modern Langsung dari Browser",
    about_desc:
      "Tanpa instalasi rumit. Buka kamera, pilih frame estetik, ambil 4 gaya terbaikmu, lalu unduh atau bagikan lewat QR Code dalam hitungan detik.",
    b1_title: "Berbasis Web & Instan",
    b1_desc: "Berjalan mulus di laptop, iPad, maupun smartphone dengan kamera bawaan atau webcam eksternal.",
    b2_title: "Filter & Frame Estetik",
    b2_desc: "Puluhan gaya frame mulai dari film strip klasik, minimalis monokrom, hingga tema event custom.",
    b3_title: "Unduh PNG & QR Share",
    b3_desc: "Hasil photostrip beresolusi tinggi langsung siap disimpan ke galeri atau dibagikan ke media sosial.",
    gal_kicker: "GALERI KOMUNITAS",
    gal_title: "Inspirasi Photostrip dari Pengguna",
    frm_kicker: "PILIHAN FRAME",
    frm_title: "Pilih Gaya Frame Favoritmu",
    frm_desc: "Tersedia 10 frame estetik (3-cut & 4-cut) dan 3 frame spesial Christmas yang bisa langsung dipakai di studio.",
    frm_btn: "Coba Frame di Booth Sekarang",
    prc_kicker: "HARGA TRANSPARAN",
    prc_title: "Mulai Gratis, Upgrade Kapan Saja",
    prc_cta_1: "Mulai Gratis",
    prc_cta_2: "Pilih Creator",
    prc_cta_3: "Hubungi Kami",
    dl_kicker: "UNDUH APLIKASI",
    dl_title: "Bisa Dipakai di Web maupun Desktop",
    dl_desc: "Gunakan langsung lewat browser atau pasang sebagai aplikasi desktop untuk event offline tanpa koneksi internet.",
    dl_web: "Buka Versi Web",
    dl_app: "Info Aplikasi Desktop",
    footer_note: "Dibuat untuk mengabadikan setiap momen seru."
  },
  en: {
    nav_about: "ABOUT",
    nav_gallery: "GALLERY",
    nav_frame: "FRAMES",
    nav_pricing: "PRICING",
    nav_download: "DOWNLOAD APP",
    nav_login: "SIGN IN",
    hero_start: "START",
    hero_sub: "CLICK START TO CAPTURE YOUR MOMENT",
    quota_login: "Sign In",
    corner_left: "WEB BASED",
    corner_center: "SCROLL TO EXPLORE",
    corner_right: "START FREE",
    about_kicker: "ABOUT HUGO",
    about_title: "Modern Photobooth Right in Your Browser",
    about_desc:
      "No complex setup. Open your camera, pick an aesthetic frame, snap your poses, and download or share via QR in seconds.",
    b1_title: "Web-Based & Instant",
    b1_desc: "Runs smoothly on laptops, iPads, and phones using built-in or external USB cameras.",
    b2_title: "Aesthetic Filters & Frames",
    b2_desc: "Dozens of frame styles from classic film strips and monochrome to custom event themes.",
    b3_title: "PNG Download & QR Share",
    b3_desc: "High-resolution photostrips ready to save to your gallery or share straight to social media.",
    gal_kicker: "COMMUNITY GALLERY",
    gal_title: "Photostrip Inspiration from Users",
    frm_kicker: "FRAME STYLES",
    frm_title: "Choose Your Favorite Frame Style",
    frm_desc: "Includes 10 aesthetic frames (3-cut & 4-cut) and 3 Christmas edition frames ready to use in the studio.",
    frm_btn: "Try Frame in Booth Now",
    prc_kicker: "TRANSPARENT PRICING",
    prc_title: "Start Free, Upgrade Anytime",
    prc_cta_1: "Start Free",
    prc_cta_2: "Choose Creator",
    prc_cta_3: "Contact Us",
    dl_kicker: "DOWNLOAD APP",
    dl_title: "Available on Web and Desktop",
    dl_desc: "Use directly in your browser or install as a desktop app for offline events without internet.",
    dl_web: "Open Web Version",
    dl_app: "Desktop App Info",
    footer_note: "Crafted to capture every fun moment."
  }
};

const PRICES = {
  IDR: { free: "Rp 0", creator: "Rp 49.000", event: "Rp 199.000" },
  USD: { free: "$0", creator: "$3", event: "$12" }
};

// 13 Custom Frames from user's uploaded sheets
const FRAMES = {
  our_little_moments: {
    name: "Our Little Moments",
    caption: "our little moments",
    sub: "2026",
    shots: 3,
    bg: "#263f6b",
    pattern: "denim",
    patternColor: "rgba(255,255,255,0.14)",
    slotBg: "#f5ece8",
    textColor: "#f8fafc",
    subColor: "#bfdbfe",
    decals: ["🎀", "⭐", "✨"],
    shape: "rect"
  },
  best_day_ever: {
    name: "Best Day Ever",
    caption: "best day ever",
    sub: "a little pocket of happy",
    shots: 3,
    bg: "#dbeafe",
    pattern: "gingham",
    patternColor: "rgba(96, 165, 250, 0.35)",
    slotBg: "#ffffff",
    textColor: "#1e3a8a",
    subColor: "#3b82f6",
    decals: ["🎀", "🩵", "🎀"],
    shape: "rect"
  },
  forever_yours: {
    name: "Forever Yours",
    caption: "forever yours",
    sub: "you & me",
    shots: 3,
    bg: "#f5ebe0",
    pattern: "plaid",
    patternColor: "rgba(127, 29, 29, 0.25)",
    slotBg: "#fffaf7",
    textColor: "#7f1d1d",
    subColor: "#991b1b",
    decals: ["🎀", "❤️", "✨"],
    shape: "rect"
  },
  cherry_sweet: {
    name: "Cherry Sweet",
    caption: "cherry sweet",
    sub: "so in love",
    shots: 3,
    bg: "#fffaf5",
    pattern: "grid",
    patternColor: "rgba(180, 140, 130, 0.16)",
    slotBg: "#ffffff",
    textColor: "#991b1b",
    subColor: "#dc2626",
    decals: ["🍒", "❤️", "🎀"],
    shape: "rect"
  },
  head_in_clouds: {
    name: "Head in the Clouds",
    caption: "head in the clouds",
    sub: "with you",
    shots: 3,
    bg: "#e0e7ff",
    pattern: "clouds",
    patternColor: "rgba(244, 114, 182, 0.18)",
    slotBg: "#ffffff",
    textColor: "#312e81",
    subColor: "#6366f1",
    decals: ["☁️", "🎀", "🐰"],
    shape: "arch"
  },
  memories: {
    name: "Memories",
    caption: "memories",
    sub: "collected, not forgotten",
    shots: 3,
    bg: "#fdf8ec",
    pattern: "grid",
    patternColor: "rgba(161, 140, 100, 0.18)",
    slotBg: "#ffffff",
    textColor: "#44403c",
    subColor: "#78716c",
    decals: ["📎", "🩵", "✨"],
    shape: "rect"
  },
  love_letters: {
    name: "Love Letters",
    caption: "love letters",
    sub: "written just for you",
    shots: 4,
    bg: "#fff5f7",
    pattern: "grid",
    patternColor: "rgba(244, 114, 182, 0.15)",
    slotBg: "#ffffff",
    textColor: "#831843",
    subColor: "#be185d",
    decals: ["📎", "💌", "💿"],
    shape: "rect"
  },
  after_dark: {
    name: "After Dark",
    caption: "after dark",
    sub: "just us",
    shots: 3,
    bg: "#09090b",
    pattern: "solid",
    patternColor: "rgba(255,255,255,0.06)",
    slotBg: "#18181b",
    textColor: "#fafafa",
    subColor: "#a1a1aa",
    decals: ["📎", "💿", "🎀"],
    shape: "rect"
  },
  starry_night: {
    name: "Starry Night",
    caption: "starry night",
    sub: "wish upon us",
    shots: 4,
    bg: "#172554",
    pattern: "polka",
    patternColor: "rgba(255, 255, 255, 0.22)",
    slotBg: "#f8fafc",
    textColor: "#ffffff",
    subColor: "#93c5fd",
    decals: ["🎀", "⭐", "✨"],
    shape: "rect"
  },
  butter_cherries: {
    name: "Butter & Cherries",
    caption: "butter & cherries",
    sub: "sweet like us",
    shots: 3,
    bg: "#fef9c3",
    pattern: "gingham",
    patternColor: "rgba(250, 204, 21, 0.45)",
    slotBg: "#ffffff",
    textColor: "#854d0e",
    subColor: "#ca8a04",
    decals: ["🍒", "🐰", "❤️"],
    shape: "rect"
  },
  xmas_red: {
    name: "Merry Christmas Red",
    caption: "Merry Christmas",
    sub: "Selfitorial • Holiday",
    shots: 3,
    bg: "#7f1d1d",
    pattern: "xmas",
    patternColor: "rgba(254, 240, 138, 0.22)",
    slotBg: "#ffffff",
    textColor: "#fef2f2",
    subColor: "#fca5a5",
    decals: ["🦌", "🎄", "✨"],
    shape: "round"
  },
  xmas_silver: {
    name: "Merry Christmas Silver",
    caption: "Merry Christmas",
    sub: "Selfitorial • Holiday",
    shots: 3,
    bg: "#d4d4d8",
    pattern: "xmas",
    patternColor: "rgba(127, 29, 29, 0.14)",
    slotBg: "#ffffff",
    textColor: "#7f1d1d",
    subColor: "#52525b",
    decals: ["🦌", "🎅", "❄️"],
    shape: "round"
  },
  xmas_santa: {
    name: "Santa Ho Ho Ho",
    caption: "HO HO HO!",
    sub: "Merry Christmas",
    shots: 3,
    bg: "#991b1b",
    pattern: "xmas",
    patternColor: "rgba(255, 255, 255, 0.15)",
    slotBg: "#ffffff",
    textColor: "#ffffff",
    subColor: "#fecaca",
    decals: ["🎅", "🦌", "❄️"],
    shape: "round"
  }
};

let currentLang = "id";
let guestQuota = 1;
let useWebcam = false;
let isMirrored = false;
let mediaStream = null;
let virtualAnimId = null;
let capturedFrames = [];
let isCapturing = false;

const themeToggle = document.getElementById("themeToggle");
const langToggle = document.getElementById("langToggle");
const langFlag = document.getElementById("langFlag");
const langCode = document.getElementById("langCode");
const quotaText = document.getElementById("quotaText");

const boothModal = document.getElementById("boothModal");
const btnStartBooth = document.getElementById("btnStartBooth");
const btnStartFreeCorner = document.getElementById("btnStartFreeCorner");
const btnOpenFromFrame = document.getElementById("btnOpenFromFrame");
const btnCloseBooth = document.getElementById("btnCloseBooth");
const btnMirrorCam = document.getElementById("btnMirrorCam");
const btnCamToggle = document.getElementById("btnCamToggle");
const boothStatusText = document.getElementById("boothStatusText");

const videoPreview = document.getElementById("videoPreview");
const virtualCanvas = document.getElementById("virtualCanvas");
const vCtx = virtualCanvas.getContext("2d");
const stripCanvas = document.getElementById("stripCanvas");
const sCtx = stripCanvas.getContext("2d");
const filterSelect = document.getElementById("filterSelect");
const themeSelect = document.getElementById("themeSelect");
const stripTitleInput = document.getElementById("stripTitleInput");
const btnSnapAll = document.getElementById("btnSnapAll");
const btnManualPro = document.getElementById("btnManualPro");
const proHintText = document.getElementById("proHintText");
const btnResetStrip = document.getElementById("btnResetStrip");
const btnDownloadStrip = document.getElementById("btnDownloadStrip");
const countdownOverlay = document.getElementById("countdownOverlay");
const flashOverlay = document.getElementById("flashOverlay");
const frameGalleryGrid = document.getElementById("frameGalleryGrid");

const loginModal = document.getElementById("loginModal");
const btnLoginModal = document.getElementById("btnLoginModal");
const btnQuotaLogin = document.getElementById("btnQuotaLogin");
const btnCloseLogin = document.getElementById("btnCloseLogin");
const btnDemoLogin = document.getElementById("btnDemoLogin");

// Theme Toggle
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
});

// Language Toggle
function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  langFlag.textContent = lang === "id" ? "🇮🇩" : "🇺🇸";
  langCode.textContent = lang.toUpperCase();
  updateQuotaText();
  updateSnapButtonLabel();
}

function updateQuotaText() {
  quotaText.textContent =
    currentLang === "id" ? `Kuota Tamu: ${guestQuota}/2` : `Guest Quota: ${guestQuota}/2`;
}

langToggle.addEventListener("click", () => {
  applyLang(currentLang === "id" ? "en" : "id");
});

// Currency Switcher
document.querySelectorAll(".cur-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cur-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cur = btn.getAttribute("data-currency");
    document.querySelectorAll("[data-plan]").forEach((el) => {
      el.textContent = PRICES[cur][el.getAttribute("data-plan")];
    });
  });
});

// Procedural Frame Background Painter (used for both thumbnails and full strip)
function paintFrameBackground(ctx, w, h, frame) {
  ctx.fillStyle = frame.bg;
  ctx.fillRect(0, 0, w, h);

  if (frame.pattern === "gingham" || frame.pattern === "plaid") {
    ctx.fillStyle = frame.patternColor;
    const step = Math.max(12, Math.round(w / 14));
    for (let x = 0; x < w; x += step * 2) ctx.fillRect(x, 0, step, h);
    for (let y = 0; y < h; y += step * 2) ctx.fillRect(0, y, w, step);
  } else if (frame.pattern === "grid") {
    ctx.strokeStyle = frame.patternColor;
    ctx.lineWidth = 1;
    const step = Math.max(10, Math.round(w / 16));
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  } else if (frame.pattern === "polka") {
    ctx.fillStyle = frame.patternColor;
    const step = Math.max(14, Math.round(w / 10));
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        ctx.beginPath();
        ctx.arc(x + ((Math.floor(y / step) % 2) * step) / 2, y, step * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (frame.pattern === "denim") {
    ctx.strokeStyle = frame.patternColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.setLineDash([]);
  } else if (frame.pattern === "clouds") {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#dbeafe");
    grad.addColorStop(0.5, "#f3e8ff");
    grad.addColorStop(1, "#fce7f3");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  } else if (frame.pattern === "xmas") {
    ctx.fillStyle = frame.patternColor;
    const step = Math.max(18, Math.round(w / 7));
    for (let y = step; y < h; y += step * 2) {
      for (let x = step; x < w; x += step * 2) {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

function drawRoundedSlotPath(ctx, x, y, w, h, shape) {
  ctx.beginPath();
  if (shape === "arch") {
    const r = w * 0.35;
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
  } else if (shape === "round") {
    const r = Math.min(18, w * 0.12);
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.roundRect(x, y, w, h, 4);
  }
}

// Render Photostrip (shared for full canvas + gallery thumbnails)
function drawStripOnCanvas(canvas, frameKey, framesList, customTitle) {
  const frame = FRAMES[frameKey] || FRAMES.our_little_moments;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const scale = w / 320;

  paintFrameBackground(ctx, w, h, frame);

  const total = frame.shots;
  const padX = 20 * scale;
  const topPad = (frame.pattern === "xmas" ? 48 : 26) * scale;
  const bottomArea = 76 * scale;
  const gap = 12 * scale;
  const cellW = w - padX * 2;
  const availH = h - topPad - bottomArea - gap * (total - 1);
  const cellH = availH / total;

  // Christmas top header
  if (frame.pattern === "xmas") {
    ctx.fillStyle = frame.textColor;
    ctx.font = `700 ${Math.round(18 * scale)}px 'Space Grotesk', sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(customTitle || frame.caption, w / 2, 30 * scale);
  }

  for (let i = 0; i < total; i++) {
    const y = topPad + i * (cellH + gap);
    ctx.save();
    drawRoundedSlotPath(ctx, padX, y, cellW, cellH, frame.shape);
    ctx.clip();

    if (framesList && framesList[i]) {
      ctx.drawImage(framesList[i], padX, y, cellW, cellH);
    } else {
      ctx.fillStyle = frame.slotBg;
      ctx.fillRect(padX, y, cellW, cellH);
      if (scale >= 0.7) {
        ctx.fillStyle = frame.subColor;
        ctx.font = `700 ${Math.round(11 * scale)}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(`POSE ${i + 1}`, w / 2, y + cellH / 2 + 4);
      }
    }
    ctx.restore();
  }

  // Decorative decals
  ctx.font = `${Math.round(20 * scale)}px sans-serif`;
  ctx.textAlign = "center";
  if (frame.decals[0]) ctx.fillText(frame.decals[0], w * 0.84, topPad + 8 * scale);
  if (frame.decals[1]) ctx.fillText(frame.decals[1], w * 0.14, topPad + cellH + 4 * scale);
  if (frame.decals[2]) ctx.fillText(frame.decals[2], w * 0.86, h - bottomArea - 6 * scale);

  // Footer caption
  const footerTitle = customTitle || frame.caption;
  ctx.fillStyle = frame.textColor;
  ctx.font = `700 ${Math.round(15 * scale)}px 'Space Grotesk', sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(footerTitle, w / 2, h - 38 * scale);

  ctx.fillStyle = frame.subColor;
  ctx.font = `500 ${Math.round(10 * scale)}px Inter, sans-serif`;
  ctx.fillText(frame.sub, w / 2, h - 18 * scale);
}

function buildFrameGallery() {
  frameGalleryGrid.innerHTML = "";
  Object.entries(FRAMES).forEach(([key, frame]) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "frame-card" + (themeSelect.value === key ? " active" : "");
    card.dataset.frameKey = key;

    const thumb = document.createElement("canvas");
    thumb.width = 130;
    thumb.height = 326;
    thumb.className = "frame-thumb";
    drawStripOnCanvas(thumb, key, null, null);

    const title = document.createElement("div");
    title.className = "frame-card-title";
    title.textContent = frame.name;

    const meta = document.createElement("div");
    meta.className = "frame-card-meta";
    meta.textContent = `${frame.shots}-Cut`;

    card.appendChild(thumb);
    card.appendChild(title);
    card.appendChild(meta);

    card.addEventListener("click", () => {
      themeSelect.value = key;
      capturedFrames = [];
      syncFrameSelectionUI();
      renderStrip();
    });

    frameGalleryGrid.appendChild(card);
  });
}

function syncFrameSelectionUI() {
  const current = themeSelect.value;
  document.querySelectorAll(".frame-card").forEach((c) => {
    c.classList.toggle("active", c.dataset.frameKey === current);
  });
  updateSnapButtonLabel();
}

function updateSnapButtonLabel() {
  const frame = FRAMES[themeSelect.value] || FRAMES.our_little_moments;
  btnSnapAll.textContent =
    currentLang === "id"
      ? `📸 Auto Timer (${frame.shots} Foto)`
      : `📸 Auto Timer (${frame.shots} Shots)`;
}

function renderStrip() {
  const frame = FRAMES[themeSelect.value] || FRAMES.our_little_moments;
  stripCanvas.width = 320;
  stripCanvas.height = frame.shots === 4 ? 920 : 820;
  const customTitle = stripTitleInput.value.trim();
  drawStripOnCanvas(stripCanvas, themeSelect.value, capturedFrames, customTitle || null);
  btnDownloadStrip.disabled = capturedFrames.length < frame.shots;
}

// Virtual Camera Animation
function drawVirtual(t) {
  const w = virtualCanvas.width;
  const h = virtualCanvas.height;
  vCtx.save();
  vCtx.filter = filterSelect.value;
  const g = vCtx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#18181b");
  g.addColorStop(0.5, "#3f3f46");
  g.addColorStop(1, "#09090b");
  vCtx.fillStyle = g;
  vCtx.fillRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2 + Math.sin(t * 0.003) * 5;
  vCtx.fillStyle = "#f4f4f5";
  vCtx.beginPath();
  vCtx.arc(cx, cy - 16, 62, 0, Math.PI * 2);
  vCtx.fill();

  vCtx.fillStyle = "#18181b";
  vCtx.fillRect(cx - 42, cy - 32, 34, 18);
  vCtx.fillRect(cx + 8, cy - 32, 34, 18);
  vCtx.fillRect(cx - 8, cy - 26, 16, 4);

  vCtx.strokeStyle = "#18181b";
  vCtx.lineWidth = 4;
  vCtx.beginPath();
  vCtx.arc(cx, cy - 4, 22, 0.15 * Math.PI, 0.85 * Math.PI);
  vCtx.stroke();

  vCtx.fillStyle = "rgba(255,255,255,0.65)";
  vCtx.font = "600 14px Inter, sans-serif";
  vCtx.textAlign = "center";
  vCtx.fillText("HUGO VIRTUAL STUDIO", cx, h - 24);
  vCtx.restore();

  if (!useWebcam && !boothModal.classList.contains("hidden")) {
    virtualAnimId = requestAnimationFrame(drawVirtual);
  }
}

async function toggleWebcam() {
  if (useWebcam) {
    stopWebcam();
    return;
  }
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
    videoPreview.srcObject = mediaStream;
    useWebcam = true;
    if (virtualAnimId) cancelAnimationFrame(virtualAnimId);
    virtualCanvas.classList.add("hidden");
    videoPreview.classList.remove("hidden");
    videoPreview.style.filter = filterSelect.value;
    btnCamToggle.textContent = "Pakai Mode Virtual";
    boothStatusText.textContent = "Kamera Aktif";
  } catch {
    boothStatusText.textContent = "Kamera tidak tersedia — Mode Virtual";
  }
}

function stopWebcam() {
  useWebcam = false;
  if (mediaStream) {
    mediaStream.getTracks().forEach((tr) => tr.stop());
    mediaStream = null;
  }
  videoPreview.classList.add("hidden");
  virtualCanvas.classList.remove("hidden");
  btnCamToggle.textContent = "Aktifkan Kamera";
  boothStatusText.textContent = "Mode Studio Virtual";
  if (!boothModal.classList.contains("hidden")) {
    virtualAnimId = requestAnimationFrame(drawVirtual);
  }
}

function openBooth() {
  boothModal.classList.remove("hidden");
  syncFrameSelectionUI();
  renderStrip();
  if (!useWebcam) {
    virtualAnimId = requestAnimationFrame(drawVirtual);
  }
}

function closeBooth() {
  boothModal.classList.add("hidden");
  if (virtualAnimId) cancelAnimationFrame(virtualAnimId);
  stopWebcam();
}

btnStartBooth.addEventListener("click", openBooth);
btnStartFreeCorner.addEventListener("click", openBooth);
btnOpenFromFrame.addEventListener("click", openBooth);
document.querySelectorAll(".open-booth-trigger").forEach((el) => el.addEventListener("click", openBooth));
btnCloseBooth.addEventListener("click", closeBooth);
boothModal.querySelector(".booth-backdrop").addEventListener("click", closeBooth);
btnCamToggle.addEventListener("click", toggleWebcam);

btnMirrorCam.addEventListener("click", () => {
  isMirrored = !isMirrored;
  videoPreview.classList.toggle("mirrored", isMirrored);
  virtualCanvas.classList.toggle("mirrored", isMirrored);
  btnMirrorCam.textContent = isMirrored ? "⇄ Flip: ON" : "⇄ Flip Kamera";
});

filterSelect.addEventListener("change", () => {
  if (useWebcam) videoPreview.style.filter = filterSelect.value;
});

function captureFrame() {
  const off = document.createElement("canvas");
  off.width = 640;
  off.height = 480;
  const ctx = off.getContext("2d");
  ctx.filter = filterSelect.value;
  if (isMirrored) {
    ctx.translate(off.width, 0);
    ctx.scale(-1, 1);
  }
  if (useWebcam && videoPreview.readyState >= 2) {
    ctx.drawImage(videoPreview, 0, 0, off.width, off.height);
  } else {
    ctx.drawImage(virtualCanvas, 0, 0, off.width, off.height);
  }
  return off;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

btnSnapAll.addEventListener("click", async () => {
  if (isCapturing) return;
  const frame = FRAMES[themeSelect.value] || FRAMES.our_little_moments;
  isCapturing = true;
  capturedFrames = [];
  btnSnapAll.disabled = true;
  renderStrip();

  for (let i = 0; i < frame.shots; i++) {
    countdownOverlay.classList.remove("hidden");
    for (let c = 3; c >= 1; c--) {
      countdownOverlay.textContent = String(c);
      await sleep(600);
    }
    countdownOverlay.classList.add("hidden");
    flashOverlay.classList.add("active");
    capturedFrames.push(captureFrame());
    renderStrip();
    await sleep(140);
    flashOverlay.classList.remove("active");
    await sleep(260);
  }

  if (guestQuota > 0) guestQuota -= 1;
  updateQuotaText();
  btnSnapAll.disabled = false;
  isCapturing = false;
});

btnManualPro.addEventListener("click", () => {
  proHintText.classList.remove("hidden");
});

btnResetStrip.addEventListener("click", () => {
  if (isCapturing) return;
  capturedFrames = [];
  renderStrip();
});

themeSelect.addEventListener("change", () => {
  capturedFrames = [];
  syncFrameSelectionUI();
  renderStrip();
});

stripTitleInput.addEventListener("input", renderStrip);

btnDownloadStrip.addEventListener("click", () => {
  const a = document.createElement("a");
  a.download = `hugo-${themeSelect.value}-${Date.now()}.png`;
  a.href = stripCanvas.toDataURL("image/png");
  a.click();
});

// Login Modal
function openLogin() {
  loginModal.classList.remove("hidden");
}
function closeLogin() {
  loginModal.classList.add("hidden");
}
btnLoginModal.addEventListener("click", openLogin);
btnQuotaLogin.addEventListener("click", openLogin);
btnCloseLogin.addEventListener("click", closeLogin);
loginModal.querySelector(".booth-backdrop").addEventListener("click", closeLogin);
btnDemoLogin.addEventListener("click", () => {
  guestQuota = 2;
  updateQuotaText();
  closeLogin();
});

buildFrameGallery();
applyLang("id");
syncFrameSelectionUI();
renderStrip();
