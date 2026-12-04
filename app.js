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
    about_title: "Photobooth Modern di Browser Anda",
    about_desc:
      "Tanpa instalasi rumit. Buka kamera, pilih tata letak & frame estetik, ambil gaya terbaikmu, lalu unduh atau bagikan dalam hitungan detik.",
    b1_title: "Berbasis Web & Instan",
    b1_desc: "Jalan mulus di laptop, iPad, maupun HP dengan webcam bawaan atau kamera eksternal.",
    b2_title: "Filter & Frame Estetik",
    b2_desc: "Puluhan gaya frame mulai dari film strip klasik, grid estetik, hingga edisi spesial.",
    b3_title: "Unduh PNG & QR Share",
    b3_desc: "Hasil photostrip beresolusi tinggi langsung siap disimpan ke galeri atau dibagikan.",
    gal_kicker: "GALERI KOMUNITAS",
    gal_title: "Inspirasi Photostrip dari Pengguna",
    frm_kicker: "PILIHAN FRAME",
    frm_title: "Pilih Gaya Frame Favoritmu",
    frm_desc: "Tersedia 10 frame estetik dan 3 frame spesial Christmas yang bisa dipadukan dengan tata letak pilihanmu.",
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
      "No complex setup. Open your camera, pick a layout & aesthetic frame, snap your poses, and download in seconds.",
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
    frm_desc: "Includes 10 aesthetic frames and 3 Christmas edition frames ready to pair with any grid layout.",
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

const LAYOUTS = {
  "1x2": { cols: 1, rows: 2 },
  "1x3": { cols: 1, rows: 3 },
  "1x4": { cols: 1, rows: 4 },
  "2x2": { cols: 2, rows: 2 },
  "2x3": { cols: 2, rows: 3 },
  "3x3": { cols: 3, rows: 3 },
  "1x1": { cols: 1, rows: 1 }
};

const FRAMES = {
  clean_white: {
    name: "Clean White",
    cat: ["classic"],
    caption: "HUGO STUDIO",
    sub: "2026 • CLEAN EDITION",
    shots: 3,
    bg: "#ffffff",
    pattern: "solid",
    patternColor: "rgba(0,0,0,0.04)",
    slotBg: "#f4f4f5",
    textColor: "#111115",
    subColor: "#71717a",
    decals: ["", "", ""],
    shape: "rect",
    inGallery: false
  },
  midnight_black: {
    name: "Midnight Black",
    cat: ["classic", "dark"],
    caption: "HUGO STUDIO",
    sub: "2026 • DARK EDITION",
    shots: 3,
    bg: "#111114",
    pattern: "solid",
    patternColor: "rgba(255,255,255,0.06)",
    slotBg: "#1c1c21",
    textColor: "#f5f5f7",
    subColor: "#9a9aa3",
    decals: ["", "", ""],
    shape: "rect",
    inGallery: false
  },
  sepia_vintage: {
    name: "Sepia Vintage",
    cat: ["classic"],
    caption: "SEPIA VINTAGE",
    sub: "HUGO FILM LAB",
    shots: 3,
    bg: "#d8cdb8",
    pattern: "solid",
    patternColor: "rgba(30,27,24,0.1)",
    slotBg: "#ebe4d5",
    textColor: "#1e1b18",
    subColor: "#574c41",
    decals: ["", "", ""],
    shape: "rect",
    inGallery: false
  },
  our_little_moments: {
    name: "Our Little Moments",
    cat: ["aesthetic"],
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
    shape: "rect",
    inGallery: true
  },
  best_day_ever: {
    name: "Best Day Ever",
    cat: ["aesthetic"],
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
    shape: "rect",
    inGallery: true
  },
  forever_yours: {
    name: "Forever Yours",
    cat: ["aesthetic"],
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
    shape: "rect",
    inGallery: true
  },
  cherry_sweet: {
    name: "Cherry Sweet",
    cat: ["aesthetic", "pink"],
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
    shape: "rect",
    inGallery: true
  },
  head_in_clouds: {
    name: "Head in the Clouds",
    cat: ["aesthetic", "pink"],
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
    shape: "arch",
    inGallery: true
  },
  memories: {
    name: "Memories",
    cat: ["aesthetic", "classic"],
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
    shape: "rect",
    inGallery: true
  },
  love_letters: {
    name: "Love Letters",
    cat: ["aesthetic", "pink"],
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
    shape: "rect",
    inGallery: true
  },
  after_dark: {
    name: "After Dark",
    cat: ["aesthetic", "dark"],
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
    shape: "rect",
    inGallery: true
  },
  starry_night: {
    name: "Starry Night",
    cat: ["aesthetic", "dark"],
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
    shape: "rect",
    inGallery: true
  },
  butter_cherries: {
    name: "Butter & Cherries",
    cat: ["aesthetic"],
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
    shape: "rect",
    inGallery: true
  },
  xmas_red: {
    name: "Merry Christmas Red",
    cat: ["xmas"],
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
    shape: "round",
    inGallery: true
  },
  xmas_silver: {
    name: "Merry Christmas Silver",
    cat: ["xmas"],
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
    shape: "round",
    inGallery: true
  },
  xmas_santa: {
    name: "Santa Ho Ho Ho",
    cat: ["xmas"],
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
    shape: "round",
    inGallery: true
  }
};

let currentLang = "id";
let guestQuota = 1;
let useWebcam = false;
let isMirrored = false;
let mediaStream = null;
let virtualAnimId = null;
let isCapturing = false;

let currentLayout = "1x2";
let captureMode = "photo"; // "photo" | "gif"
let timerDelaySec = 0;
let slotImages = [null, null]; // Each slot: Canvas/Image OR Array<Canvas> (GIF burst)
let selectedSlotIndex = 0;
let stripAnimTimer = null;
let stripAnimFrame = 0;

// Step 2 Editor Customization State
let editorCategory = "all";
let customBgColor = null;
let customPattern = null;
let postFilter = "none";
let activeSticker = null;
let placedStickers = []; // [{ emoji, nx, ny }]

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
const boothStatusText = document.getElementById("boothStatusText");

const studioCaptureView = document.getElementById("studioCaptureView");
const studioFrameView = document.getElementById("studioFrameView");
const videoPreview = document.getElementById("videoPreview");
const virtualCanvas = document.getElementById("virtualCanvas");
const vCtx = virtualCanvas.getContext("2d");
const stripCanvas = document.getElementById("stripCanvas");
const filterSelect = document.getElementById("filterSelect");
const themeSelect = document.getElementById("themeSelect");
const stripTitleInput = document.getElementById("stripTitleInput");
const countdownOverlay = document.getElementById("countdownOverlay");
const flashOverlay = document.getElementById("flashOverlay");
const frameGalleryGrid = document.getElementById("frameGalleryGrid");

const slotCounterLabel = document.getElementById("slotCounterLabel");
const slotGrid = document.getElementById("slotGrid");
const btnSnapSlot = document.getElementById("btnSnapSlot");
const btnUploadPhoto = document.getElementById("btnUploadPhoto");
const uploadPhotoInput = document.getElementById("uploadPhotoInput");
const slotRemainingText = document.getElementById("slotRemainingText");
const captureActionGroup = document.getElementById("captureActionGroup");
const completeActionGroup = document.getElementById("completeActionGroup");
const btnGoToFrame = document.getElementById("btnGoToFrame");
const btnQuickReset = document.getElementById("btnQuickReset");
const btnBackToCapture = document.getElementById("btnBackToCapture");
const btnDownloadStrip = document.getElementById("btnDownloadStrip");
const btnDownloadGif = document.getElementById("btnDownloadGif");
const btnShareEditor = document.getElementById("btnShareEditor");
const btnResetStrip = document.getElementById("btnResetStrip");
const editorTemplateGrid = document.getElementById("editorTemplateGrid");
const selectedTemplateLabel = document.getElementById("selectedTemplateLabel");
const btnUndoSticker = document.getElementById("btnUndoSticker");
const btnClearStickers = document.getElementById("btnClearStickers");

const btnDuoRoom = document.getElementById("btnDuoRoom");
const studioTogetherView = document.getElementById("studioTogetherView");
const togetherLocalVideo = document.getElementById("togetherLocalVideo");
const togetherLocalCanvas = document.getElementById("togetherLocalCanvas");
const togetherRemoteVideo = document.getElementById("togetherRemoteVideo");
const togetherRemoteCanvas = document.getElementById("togetherRemoteCanvas");
const togetherWaitingText = document.getElementById("togetherWaitingText");
const togetherSyncStatus = document.getElementById("togetherSyncStatus");
const togetherCountdown = document.getElementById("togetherCountdown");
const togetherSnapBar = document.getElementById("togetherSnapBar");
const togetherInvitePanel = document.getElementById("togetherInvitePanel");
const togetherCapturePanel = document.getElementById("togetherCapturePanel");
const togetherSlotCounter = document.getElementById("togetherSlotCounter");
const togetherSlotGrid = document.getElementById("togetherSlotGrid");
const togetherCaptureActions = document.getElementById("togetherCaptureActions");
const togetherCompleteActions = document.getElementById("togetherCompleteActions");
const btnTogetherContinue = document.getElementById("btnTogetherContinue");
const btnTogetherReset = document.getElementById("btnTogetherReset");
const btnSnapTogether = document.getElementById("btnSnapTogether");
const btnCopyInviteLink = document.getElementById("btnCopyInviteLink");
const btnShareInviteLink = document.getElementById("btnShareInviteLink");
const togetherInviteUrl = document.getElementById("togetherInviteUrl");
const togetherRoomCode = document.getElementById("togetherRoomCode");
const joinCodeInput = document.getElementById("joinCodeInput");
const btnJoinByCode = document.getElementById("btnJoinByCode");
const btnTogetherSwitchCam = document.getElementById("btnTogetherSwitchCam");
const btnTogetherExit = document.getElementById("btnTogetherExit");

const loginModal = document.getElementById("loginModal");
const btnLoginModal = document.getElementById("btnLoginModal");
const btnQuotaLogin = document.getElementById("btnQuotaLogin");
const btnCloseLogin = document.getElementById("btnCloseLogin");
const btnDemoLogin = document.getElementById("btnDemoLogin");

// Theme & Language
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  html.setAttribute("data-theme", html.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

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
}

function updateQuotaText() {
  quotaText.textContent =
    currentLang === "id" ? `Kuota Tamu: ${guestQuota}/2` : `Guest Quota: ${guestQuota}/2`;
}

langToggle.addEventListener("click", () => applyLang(currentLang === "id" ? "en" : "id"));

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

// Layout Picker & Slot Grid
function setLayout(layoutKey) {
  currentLayout = layoutKey;
  const cfg = LAYOUTS[layoutKey];
  const total = cfg.cols * cfg.rows;
  slotImages = Array.from({ length: total }, (_, i) => slotImages[i] || null);
  selectedSlotIndex = Math.min(selectedSlotIndex, total - 1);

  document.querySelectorAll(".layout-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.layout === layoutKey);
  });

  renderSlotGrid();
}

function renderSlotGrid() {
  const cfg = LAYOUTS[currentLayout];
  const total = cfg.cols * cfg.rows;
  const filledCount = slotImages.filter(Boolean).length;
  const emptyCount = total - filledCount;

  slotCounterLabel.textContent = `FOTO ${filledCount} / ${total}`;
  slotRemainingText.textContent = `Sisa ${emptyCount} dari ${total} slot kosong`;
  btnSnapSlot.textContent =
    captureMode === "gif"
      ? `Rekam GIF ${selectedSlotIndex + 1} / ${total}`
      : `Ambil foto ${selectedSlotIndex + 1} / ${total}`;

  const isComplete = emptyCount === 0;
  captureActionGroup.classList.toggle("hidden", isComplete);
  completeActionGroup.classList.toggle("hidden", !isComplete);

  const gridColsClass = total >= 5 || cfg.cols === 3 ? "cols-3" : total === 1 ? "cols-1" : "cols-2";
  slotGrid.className = `slot-grid ${gridColsClass}`;
  slotGrid.innerHTML = "";

  for (let i = 0; i < total; i++) {
    const box = document.createElement("button");
    box.type = "button";
    box.className = "slot-box" + (!isComplete && i === selectedSlotIndex ? " selected" : "");
    const item = slotImages[i];
    if (item) {
      const thumbSrc = Array.isArray(item) ? item[0].toDataURL() : item.toDataURL ? item.toDataURL() : item.src;
      const img = document.createElement("img");
      img.src = thumbSrc;
      img.alt = `Foto ${i + 1}`;
      box.appendChild(img);
      if (Array.isArray(item)) {
        const tag = document.createElement("span");
        tag.textContent = "GIF";
        tag.style.cssText =
          "position:absolute;top:5px;right:5px;background:#e11d74;color:#fff;font-size:9px;font-weight:800;padding:2px 5px;border-radius:4px;";
        box.appendChild(tag);
      }
    } else {
      box.textContent = "Kosong";
    }
    box.addEventListener("click", () => {
      if (isComplete) {
        slotImages[i] = null;
      }
      selectedSlotIndex = i;
      renderSlotGrid();
    });
    slotGrid.appendChild(box);
  }
}

document.querySelectorAll(".layout-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLayout(btn.dataset.layout));
});

document.querySelectorAll(".timer-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".timer-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    timerDelaySec = Number(btn.dataset.delay) || 0;
  });
});

document.querySelectorAll(".cam-mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cam-mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    captureMode = btn.dataset.mode === "gif" ? "gif" : "photo";
    renderSlotGrid();
  });
});

// Frame Background & Strip Rendering (supports ANY cols x rows layout!)
function isDarkHex(hex) {
  if (!hex || !hex.startsWith("#") || hex.length < 7) return false;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return r * 0.299 + g * 0.587 + b * 0.114 < 135;
}

function paintFrameBackground(ctx, w, h, frame, overrideBg, overridePat) {
  const bg = overrideBg || frame.bg;
  const pat = overridePat || frame.pattern;
  const patColor = overrideBg
    ? isDarkHex(bg)
      ? "rgba(255,255,255,0.12)"
      : "rgba(17,17,21,0.1)"
    : frame.patternColor;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  if (pat === "gingham" || pat === "plaid") {
    ctx.fillStyle = patColor;
    const step = Math.max(12, Math.round(w / 14));
    for (let x = 0; x < w; x += step * 2) ctx.fillRect(x, 0, step, h);
    for (let y = 0; y < h; y += step * 2) ctx.fillRect(0, y, w, step);
  } else if (pat === "vstripes") {
    ctx.fillStyle = patColor;
    const step = Math.max(10, Math.round(w / 16));
    for (let x = 0; x < w; x += step * 2) ctx.fillRect(x, 0, step, h);
  } else if (pat === "diagonal") {
    ctx.strokeStyle = patColor;
    ctx.lineWidth = Math.max(2, Math.round(w / 90));
    const step = Math.max(14, Math.round(w / 14));
    for (let i = -h; i < w + h; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h, h);
      ctx.stroke();
    }
  } else if (pat === "grid") {
    ctx.strokeStyle = patColor;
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
  } else if (pat === "polka") {
    ctx.fillStyle = patColor;
    const step = Math.max(14, Math.round(w / 10));
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        ctx.beginPath();
        ctx.arc(x + ((Math.floor(y / step) % 2) * step) / 2, y, step * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (pat === "denim") {
    ctx.strokeStyle = patColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.setLineDash([]);
  } else if (pat === "clouds") {
    if (!overrideBg) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#dbeafe");
      grad.addColorStop(0.5, "#f3e8ff");
      grad.addColorStop(1, "#fce7f3");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }
  } else if (pat === "xmas") {
    ctx.fillStyle = patColor;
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
    const r = Math.min(w * 0.32, h * 0.35);
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
  } else if (shape === "round") {
    ctx.roundRect(x, y, w, h, Math.min(18, w * 0.12));
  } else {
    ctx.roundRect(x, y, w, h, 4);
  }
}

function drawImageCover(ctx, src, dx, dy, dw, dh) {
  const sw = src.videoWidth || src.naturalWidth || src.width;
  const sh = src.videoHeight || src.naturalHeight || src.height;
  if (!sw || !sh) return;
  const srcRatio = sw / sh;
  const dstRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sWidth = sw;
  let sHeight = sh;

  if (srcRatio > dstRatio) {
    sWidth = sh * dstRatio;
    sx = (sw - sWidth) / 2;
  } else if (srcRatio < dstRatio) {
    sHeight = sw / dstRatio;
    sy = (sh - sHeight) / 2;
  }
  ctx.drawImage(src, sx, sy, sWidth, sHeight, dx, dy, dw, dh);
}

function drawStripOnCanvas(canvas, frameKey, imagesList, customTitle, layoutOverride, isThumbnail) {
  const frame = FRAMES[frameKey] || FRAMES.clean_white;
  const layout = layoutOverride || LAYOUTS[currentLayout];
  const cols = layout.cols;
  const rows = layout.rows;

  const cellBaseW = cols === 1 ? 260 : cols === 2 ? 210 : 165;
  const cellBaseH = Math.round(cellBaseW * 0.75);
  const padX = 22;
  const gap = 12;
  const topPad = frame.pattern === "xmas" ? 48 : 24;
  const bottomArea = 74;

  const targetW = padX * 2 + cols * cellBaseW + (cols - 1) * gap;
  const targetH = topPad + rows * cellBaseH + (rows - 1) * gap + bottomArea;

  if (!layoutOverride) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const scale = w / targetW;

  const useBg = isThumbnail ? null : customBgColor;
  const usePat = isThumbnail ? null : customPattern;
  paintFrameBackground(ctx, w, h, frame, useBg, usePat);

  const activeTextColor = useBg ? (isDarkHex(useBg) ? "#f5f5f7" : "#111115") : frame.textColor;
  const activeSubColor = useBg ? (isDarkHex(useBg) ? "#a1a1aa" : "#52525b") : frame.subColor;

  if (frame.pattern === "xmas") {
    ctx.fillStyle = activeTextColor;
    ctx.font = `700 ${Math.round(18 * scale)}px 'Space Grotesk', sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(customTitle || frame.caption, w / 2, 30 * scale);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const x = (padX + c * (cellBaseW + gap)) * scale;
      const y = (topPad + r * (cellBaseH + gap)) * scale;
      const cw = cellBaseW * scale;
      const ch = cellBaseH * scale;

      ctx.save();
      drawRoundedSlotPath(ctx, x, y, cw, ch, frame.shape);
      ctx.clip();

      if (imagesList && imagesList[idx]) {
        const entry = imagesList[idx];
        const frameImg = Array.isArray(entry) ? entry[stripAnimFrame % entry.length] : entry;
        ctx.filter = postFilter;
        drawImageCover(ctx, frameImg, x, y, cw, ch);
        ctx.filter = "none";
      } else {
        ctx.fillStyle = frame.slotBg;
        ctx.fillRect(x, y, cw, ch);
      }
      ctx.restore();
    }
  }

  ctx.globalAlpha = 1;
  ctx.fillStyle = "#000000";
  ctx.font = `${Math.round(20 * scale)}px sans-serif`;
  ctx.textAlign = "center";
  if (frame.decals[0]) ctx.fillText(frame.decals[0], w * 0.86, topPad * scale + 8 * scale);
  if (frame.decals[1]) ctx.fillText(frame.decals[1], w * 0.14, h * 0.45);
  if (frame.decals[2]) ctx.fillText(frame.decals[2], w * 0.86, h - bottomArea * scale - 6 * scale);

  // User-placed stickers
  if (!isThumbnail && placedStickers.length > 0) {
    ctx.font = `${Math.round(28 * scale)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const st of placedStickers) {
      ctx.fillText(st.emoji, st.nx * w, st.ny * h);
    }
    ctx.textBaseline = "alphabetic";
  }

  ctx.fillStyle = activeTextColor;
  ctx.font = `700 ${Math.round(15 * scale)}px 'Space Grotesk', sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(customTitle || frame.caption, w / 2, h - 38 * scale);

  ctx.fillStyle = activeSubColor;
  ctx.font = `500 ${Math.round(10 * scale)}px Inter, sans-serif`;
  ctx.fillText(frame.sub, w / 2, h - 18 * scale);
}

function buildFrameGallery() {
  frameGalleryGrid.innerHTML = "";
  Object.entries(FRAMES)
    .filter(([, f]) => f.inGallery)
    .forEach(([key, frame]) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "frame-card" + (themeSelect.value === key ? " active" : "");
      card.dataset.frameKey = key;

      const thumb = document.createElement("canvas");
      thumb.width = 130;
      thumb.height = 326;
      thumb.className = "frame-thumb";
      drawStripOnCanvas(thumb, key, null, null, { cols: 1, rows: frame.shots }, true);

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
        document.querySelectorAll(".frame-card").forEach((c) => {
          c.classList.toggle("active", c.dataset.frameKey === key);
        });
      });

      frameGalleryGrid.appendChild(card);
    });
}

function buildEditorTemplates() {
  editorTemplateGrid.innerHTML = "";
  const entries = Object.entries(FRAMES).filter(
    ([, f]) => editorCategory === "all" || (f.cat && f.cat.includes(editorCategory))
  );
  entries.forEach(([key, frame]) => {
    const card = document.createElement("button");
    card.type = "button";
    const isActive = themeSelect.value === key;
    card.className = "ed-tpl-card" + (isActive ? " active" : "");

    if (isActive) {
      const chk = document.createElement("span");
      chk.className = "ed-tpl-check";
      chk.textContent = "✓";
      card.appendChild(chk);
    }

    const thumb = document.createElement("canvas");
    thumb.width = 116;
    thumb.height = 264;
    drawStripOnCanvas(thumb, key, slotImages, null, LAYOUTS[currentLayout], true);

    const nameSpan = document.createElement("span");
    nameSpan.className = "tpl-name";
    nameSpan.textContent = frame.name;

    card.appendChild(thumb);
    card.appendChild(nameSpan);

    card.addEventListener("click", () => {
      themeSelect.value = key;
      customBgColor = null;
      customPattern = null;
      document.querySelectorAll(".swatch-btn").forEach((s) => s.classList.remove("active"));
      document.querySelectorAll("#bgPatternPills .ed-pill").forEach((p) => p.classList.remove("active"));
      selectedTemplateLabel.textContent = `Dipilih: ${frame.name}`;
      buildEditorTemplates();
      renderStrip();
    });

    editorTemplateGrid.appendChild(card);
  });
}

function renderStrip() {
  const customTitle = stripTitleInput.value.trim();
  drawStripOnCanvas(stripCanvas, themeSelect.value, slotImages, customTitle || null, null, false);
}

// Virtual Camera & Webcam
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

async function startWebcam() {
  boothStatusText.textContent = "Menghubungkan kamera...";
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30, max: 30 } },
      audio: false
    });
    videoPreview.srcObject = mediaStream;
    useWebcam = true;
    if (virtualAnimId) cancelAnimationFrame(virtualAnimId);
    virtualCanvas.classList.add("hidden");
    videoPreview.classList.remove("hidden");
    videoPreview.style.filter = filterSelect.value;
    boothStatusText.textContent = "Kamera Aktif";
  } catch {
    useWebcam = false;
    videoPreview.classList.add("hidden");
    virtualCanvas.classList.remove("hidden");
    boothStatusText.textContent = "Kamera tidak tersedia — Mode Virtual";
    if (!boothModal.classList.contains("hidden")) {
      virtualAnimId = requestAnimationFrame(drawVirtual);
    }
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
  boothStatusText.textContent = "Mode Studio Virtual";
}

function openBooth() {
  boothModal.classList.remove("hidden");
  studioCaptureView.classList.remove("hidden");
  studioFrameView.classList.add("hidden");
  studioTogetherView.classList.add("hidden");
  renderSlotGrid();
  startWebcam();
}

function closeBooth() {
  exitTogetherView();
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
    drawImageCover(ctx, videoPreview, 0, 0, off.width, off.height);
  } else {
    drawImageCover(ctx, virtualCanvas, 0, 0, off.width, off.height);
  }
  return off;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function hasGifSlots() {
  return slotImages.some((item) => Array.isArray(item));
}

function stopStripAnimation() {
  if (stripAnimTimer) {
    clearInterval(stripAnimTimer);
    stripAnimTimer = null;
  }
  stripAnimFrame = 0;
}

function startStripAnimationIfNeeded() {
  stopStripAnimation();
  const hasGif = hasGifSlots();
  btnDownloadGif.classList.toggle("hidden", !hasGif);
  if (hasGif) {
    stripAnimTimer = setInterval(() => {
      stripAnimFrame = (stripAnimFrame + 1) % 8;
      renderStrip();
    }, 160);
  }
}

// Single-slot Capture (Photo or 8-frame GIF burst)
btnSnapSlot.addEventListener("click", async () => {
  if (isCapturing) return;
  isCapturing = true;
  btnSnapSlot.disabled = true;

  if (timerDelaySec > 0) {
    countdownOverlay.classList.remove("hidden");
    for (let c = timerDelaySec; c >= 1; c--) {
      countdownOverlay.textContent = String(c);
      await sleep(750);
    }
    countdownOverlay.classList.add("hidden");
  }

  if (captureMode === "gif") {
    const burst = [];
    for (let f = 0; f < 8; f++) {
      btnSnapSlot.textContent = `🎞️ Merekam ${f + 1}/8...`;
      burst.push(captureFrame());
      await sleep(140);
    }
    flashOverlay.classList.add("active");
    slotImages[selectedSlotIndex] = burst;
    await sleep(120);
    flashOverlay.classList.remove("active");
  } else {
    flashOverlay.classList.add("active");
    slotImages[selectedSlotIndex] = captureFrame();
    await sleep(140);
    flashOverlay.classList.remove("active");
  }

  const nextEmpty = slotImages.findIndex((item) => item === null);
  if (nextEmpty !== -1) {
    selectedSlotIndex = nextEmpty;
  }

  renderSlotGrid();
  btnSnapSlot.disabled = false;
  isCapturing = false;
});

// Upload photo into selected slot
btnUploadPhoto.addEventListener("click", () => uploadPhotoInput.click());
uploadPhotoInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      slotImages[selectedSlotIndex] = img;
      const nextEmpty = slotImages.findIndex((item) => item === null);
      if (nextEmpty !== -1) selectedSlotIndex = nextEmpty;
      renderSlotGrid();
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
  uploadPhotoInput.value = "";
});

// Switch between Capture View & Frame/Export View
btnGoToFrame.addEventListener("click", () => {
  studioCaptureView.classList.add("hidden");
  studioFrameView.classList.remove("hidden");
  const curFrame = FRAMES[themeSelect.value] || FRAMES.clean_white;
  selectedTemplateLabel.textContent = `Dipilih: ${curFrame.name}`;
  buildEditorTemplates();
  renderStrip();
  startStripAnimationIfNeeded();
});

btnBackToCapture.addEventListener("click", () => {
  stopStripAnimation();
  studioFrameView.classList.add("hidden");
  studioCaptureView.classList.remove("hidden");
});

// Step 2 Editor: Category, Color Swatches, Pattern, Filter, Stickers, Share
document.querySelectorAll("#tplCategoryBar .ed-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#tplCategoryBar .ed-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    editorCategory = btn.dataset.cat || "all";
    buildEditorTemplates();
  });
});

document.querySelectorAll("#bgColorSwatches .swatch-btn").forEach((sw) => {
  sw.addEventListener("click", () => {
    document.querySelectorAll("#bgColorSwatches .swatch-btn").forEach((s) => s.classList.remove("active"));
    sw.classList.add("active");
    customBgColor = sw.dataset.color;
    renderStrip();
  });
});

document.querySelectorAll("#bgPatternPills .ed-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#bgPatternPills .ed-pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    customPattern = btn.dataset.pattern;
    renderStrip();
  });
});

document.querySelectorAll("#stripFilterPills .ed-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#stripFilterPills .ed-pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    postFilter = btn.dataset.sfilter || "none";
    renderStrip();
  });
});

document.querySelectorAll("#stickerPalette .stk-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const emoji = btn.dataset.stk;
    if (activeSticker === emoji) {
      activeSticker = null;
      btn.classList.remove("active");
    } else {
      document.querySelectorAll("#stickerPalette .stk-btn").forEach((b) => b.classList.remove("active"));
      activeSticker = emoji;
      btn.classList.add("active");
    }
  });
});

stripCanvas.addEventListener("click", (e) => {
  if (!activeSticker) return;
  const rect = stripCanvas.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width;
  const ny = (e.clientY - rect.top) / rect.height;
  placedStickers.push({ emoji: activeSticker, nx, ny });
  renderStrip();
});

btnUndoSticker.addEventListener("click", () => {
  placedStickers.pop();
  renderStrip();
});

btnClearStickers.addEventListener("click", () => {
  placedStickers = [];
  renderStrip();
});

btnShareEditor.addEventListener("click", async () => {
  const shareUrl = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: "HUGO Photobooth", text: "Lihat hasil photostrip saya di HUGO!", url: shareUrl });
      return;
    } catch {
      // Fallback to copy
    }
  }
  try {
    await navigator.clipboard.writeText(shareUrl);
    btnShareEditor.textContent = "Tautan Tersalin ✓";
    setTimeout(() => {
      btnShareEditor.textContent = "🔗 Bagikan";
    }, 1500);
  } catch {
    // Ignore clipboard error
  }
});

themeSelect.addEventListener("change", renderStrip);
stripTitleInput.addEventListener("input", renderStrip);

function resetAllSlots() {
  stopStripAnimation();
  placedStickers = [];
  customBgColor = null;
  customPattern = null;
  postFilter = "none";
  slotImages = slotImages.map(() => null);
  selectedSlotIndex = 0;
  studioFrameView.classList.add("hidden");
  studioCaptureView.classList.remove("hidden");
  renderSlotGrid();
}

btnQuickReset.addEventListener("click", resetAllSlots);
btnResetStrip.addEventListener("click", resetAllSlots);

btnDownloadStrip.addEventListener("click", () => {
  const a = document.createElement("a");
  a.download = `hugo-${currentLayout}-${themeSelect.value}-${Date.now()}.png`;
  a.href = stripCanvas.toDataURL("image/png");
  a.click();
});

btnDownloadGif.addEventListener("click", async () => {
  if (!window.HugoGifEncoder) return;
  btnDownloadGif.disabled = true;
  const prevText = btnDownloadGif.textContent;
  btnDownloadGif.textContent = "Membuat GIF...";
  await sleep(30);

  try {
    const frames = [];
    const customTitle = stripTitleInput.value.trim();
    const savedAnim = stripAnimFrame;
    const scaleDown = Math.min(1, 280 / stripCanvas.width);
    const outW = Math.round(stripCanvas.width * scaleDown);
    const outH = Math.round(stripCanvas.height * scaleDown);

    for (let f = 0; f < 8; f++) {
      stripAnimFrame = f;
      renderStrip();
      const c = document.createElement("canvas");
      c.width = outW;
      c.height = outH;
      c.getContext("2d").drawImage(stripCanvas, 0, 0, outW, outH);
      frames.push(c);
    }
    stripAnimFrame = savedAnim;

    const blob = window.HugoGifEncoder.encodeGif(frames, 150);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.download = `hugo-${currentLayout}-${themeSelect.value}-${Date.now()}.gif`;
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  } finally {
    btnDownloadGif.disabled = false;
    btnDownloadGif.textContent = prevText;
  }
});

// Together Mode (Photobooth Bareng via BroadcastChannel + Room Code)
let togetherChannel = null;
let togetherStreamTimer = null;
let togetherRoomId = null;
let togetherPeerConnected = false;

function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function drawTogetherLocalFrame() {
  const ctx = togetherLocalCanvas.getContext("2d");
  const w = togetherLocalCanvas.width;
  const h = togetherLocalCanvas.height;
  ctx.save();
  ctx.filter = filterSelect.value;
  if (isMirrored) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }
  const srcVid = togetherLocalVideo.readyState >= 2 ? togetherLocalVideo : videoPreview;
  if (useWebcam && srcVid.readyState >= 2) {
    const vw = srcVid.videoWidth || 640;
    const vh = srcVid.videoHeight || 480;
    const cropW = Math.min(vw, vh * (w / h));
    const sx = (vw - cropW) / 2;
    ctx.drawImage(srcVid, sx, 0, cropW, vh, 0, 0, w, h);
  } else {
    ctx.drawImage(virtualCanvas, 160, 0, 320, 480, 0, 0, w, h);
  }
  ctx.restore();
}

const togetherPeerId = "p_" + Math.random().toString(36).slice(2, 10);
let togetherLastSnapId = 0;
let togetherBusy = false;

function renderTogetherSlotGrid() {
  const cfg = LAYOUTS[currentLayout];
  const total = cfg.cols * cfg.rows;
  const filledCount = slotImages.filter(Boolean).length;
  const emptyCount = total - filledCount;

  togetherSlotCounter.textContent = `FOTO ${filledCount} / ${total}`;
  btnSnapTogether.textContent = `📷 Ambil foto ${selectedSlotIndex + 1} / ${total}`;

  const isComplete = emptyCount === 0;
  togetherCaptureActions.classList.toggle("hidden", isComplete);
  togetherCompleteActions.classList.toggle("hidden", !isComplete);

  document.querySelectorAll(".t-layout-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.layout === currentLayout);
  });
  document.querySelectorAll(".t-timer-btn").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.delay) === timerDelaySec);
  });

  const gridColsClass = total >= 5 || cfg.cols === 3 ? "cols-3" : total === 1 ? "cols-1" : "cols-2";
  togetherSlotGrid.className = `slot-grid ${gridColsClass}`;
  togetherSlotGrid.innerHTML = "";

  for (let i = 0; i < total; i++) {
    const box = document.createElement("button");
    box.type = "button";
    box.className = "slot-box" + (!isComplete && i === selectedSlotIndex ? " selected" : "");
    const item = slotImages[i];
    if (item) {
      const img = document.createElement("img");
      img.src = item.toDataURL ? item.toDataURL() : item.src;
      img.alt = `Foto Bareng ${i + 1}`;
      box.appendChild(img);
    } else {
      box.textContent = "Kosong";
    }
    box.addEventListener("click", () => {
      if (isComplete) slotImages[i] = null;
      selectedSlotIndex = i;
      renderTogetherSlotGrid();
    });
    togetherSlotGrid.appendChild(box);
  }
}

function handleRemoteState(peerConnected, remoteFrame, snapId) {
  if (peerConnected && !togetherPeerConnected) {
    togetherPeerConnected = true;
    togetherWaitingText.classList.add("hidden");
    togetherRemoteCanvas.classList.remove("hidden");
    togetherInvitePanel.classList.add("hidden");
    togetherCapturePanel.classList.remove("hidden");
    togetherSyncStatus.textContent = "Teman terhubung ✓";
    renderTogetherSlotGrid();
  } else if (!peerConnected && togetherPeerConnected) {
    togetherPeerConnected = false;
    togetherRemoteCanvas.classList.add("hidden");
    togetherWaitingText.classList.remove("hidden");
    togetherInvitePanel.classList.remove("hidden");
    togetherCapturePanel.classList.add("hidden");
    togetherSyncStatus.textContent = "Menunggu teman...";
  }

  if (remoteFrame) {
    const img = new Image();
    img.onload = () => {
      togetherRemoteCanvas.getContext("2d").drawImage(img, 0, 0, togetherRemoteCanvas.width, togetherRemoteCanvas.height);
    };
    img.src = remoteFrame;
  }

  if (snapId && snapId > togetherLastSnapId) {
    togetherLastSnapId = snapId;
    runTogetherCountdown(false);
  }
}

let activePeer = null;
let activePeerConn = null;
let activeMediaCall = null;
let togetherLocalAnimId = null;

function getLocalMediaStreamForCall() {
  if (useWebcam && mediaStream) return mediaStream;
  if (typeof virtualCanvas.captureStream === "function") {
    return virtualCanvas.captureStream(24);
  }
  return null;
}

function attachRemoteStream(remoteStream) {
  togetherRemoteVideo.srcObject = remoteStream;
  togetherRemoteVideo.classList.remove("hidden");
  togetherRemoteCanvas.classList.add("hidden");
  togetherRemoteVideo.play().catch(() => {});
  handleRemoteState(true, null, 0);
}

function startTogetherLocalPreviewLoop() {
  if (togetherLocalAnimId) cancelAnimationFrame(togetherLocalAnimId);
  function tick() {
    if (studioTogetherView.classList.contains("hidden")) return;
    drawTogetherLocalFrame();
    togetherLocalAnimId = requestAnimationFrame(tick);
  }
  togetherLocalAnimId = requestAnimationFrame(tick);
}

function connectTogetherChannel(code, isGuest) {
  if (togetherChannel) togetherChannel.close();
  if (togetherStreamTimer) clearInterval(togetherStreamTimer);
  if (activeMediaCall) {
    try { activeMediaCall.close(); } catch {}
    activeMediaCall = null;
  }
  if (activePeerConn) {
    try { activePeerConn.close(); } catch {}
    activePeerConn = null;
  }
  if (activePeer) {
    try { activePeer.destroy(); } catch {}
    activePeer = null;
  }

  togetherPeerConnected = false;
  togetherLastSnapId = Date.now();
  togetherRemoteVideo.classList.add("hidden");
  togetherRemoteVideo.srcObject = null;
  togetherRemoteCanvas.classList.add("hidden");
  togetherWaitingText.classList.remove("hidden");
  togetherInvitePanel.classList.remove("hidden");
  togetherCapturePanel.classList.add("hidden");
  togetherSyncStatus.textContent = isGuest ? "Menghubungkan ke teman..." : "Menunggu teman...";

  function wirePeerConn(conn) {
    activePeerConn = conn;
    conn.on("open", () => {
      handleRemoteState(true, null, 0);
    });
    conn.on("data", (msg) => {
      if (!msg) return;
      if (msg.type === "frame") handleRemoteState(true, msg.data, 0);
      if (msg.type === "snap") handleRemoteState(true, null, Date.now());
      if (msg.type === "layout" && msg.layout && LAYOUTS[msg.layout]) {
        setLayout(msg.layout);
        renderTogetherSlotGrid();
      }
    });
    conn.on("close", () => handleRemoteState(false, null, 0));
  }

  // Use WebRTC PeerJS MediaStream (30fps smooth video) + DataChannel for sync
  if (typeof window.Peer !== "undefined") {
    const hostPeerId = `hugo-room-${code}`;
    const peerOpts = {
      config: {
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:stun1.l.google.com:19302" }
        ]
      }
    };
    activePeer = isGuest ? new window.Peer(peerOpts) : new window.Peer(hostPeerId, peerOpts);

    activePeer.on("open", () => {
      if (isGuest) {
        const conn = activePeer.connect(hostPeerId, { reliable: true });
        wirePeerConn(conn);
        const localStream = getLocalMediaStreamForCall();
        if (localStream) {
          const call = activePeer.call(hostPeerId, localStream);
          activeMediaCall = call;
          call.on("stream", attachRemoteStream);
        }
      }
    });

    activePeer.on("connection", (conn) => {
      wirePeerConn(conn);
    });

    activePeer.on("call", (call) => {
      activeMediaCall = call;
      const localStream = getLocalMediaStreamForCall();
      call.answer(localStream || undefined);
      call.on("stream", attachRemoteStream);
    });

    activePeer.on("error", () => {
      togetherSyncStatus.textContent = "Koneksi P2P gagal — cek kode ruang";
    });
    return;
  }

  // Fallback to Server Relay API (/api/room/:code) when running locally with server.js
  togetherStreamTimer = setInterval(async () => {
    if (studioTogetherView.classList.contains("hidden") || togetherBusy) return;
    togetherBusy = true;
    try {
      drawTogetherLocalFrame();
      const frameData = togetherLocalCanvas.toDataURL("image/jpeg", 0.5);
      const res = await fetch(`/api/room/${code}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ peerId: togetherPeerId, frame: frameData })
      });
      if (res.ok) {
        const data = await res.json();
        handleRemoteState(data.peerConnected, data.remoteFrame, data.snapId);
      }
    } catch {
      // Fallback silent if offline
    } finally {
      togetherBusy = false;
    }
  }, 180);
}

function openTogetherView(customCode, isGuest = false) {
  togetherRoomId = (customCode || generateRoomCode()).toUpperCase();
  const baseUrl = window.location.origin + window.location.pathname;
  const url = `${baseUrl}?room=${togetherRoomId}`;
  togetherInviteUrl.value = url;
  togetherRoomCode.textContent = togetherRoomId.split("").join(" ");

  studioCaptureView.classList.add("hidden");
  studioFrameView.classList.add("hidden");
  studioTogetherView.classList.remove("hidden");

  if (useWebcam && mediaStream) {
    togetherLocalVideo.srcObject = mediaStream;
    togetherLocalVideo.style.filter = filterSelect.value;
    togetherLocalVideo.classList.toggle("mirrored", isMirrored);
    togetherLocalVideo.classList.remove("hidden");
    togetherLocalCanvas.classList.add("hidden");
    togetherLocalVideo.play().catch(() => {});
  } else {
    togetherLocalVideo.classList.add("hidden");
    togetherLocalCanvas.classList.remove("hidden");
    startTogetherLocalPreviewLoop();
  }
  connectTogetherChannel(togetherRoomId, isGuest);
}

function exitTogetherView() {
  if (togetherLocalAnimId) cancelAnimationFrame(togetherLocalAnimId);
  togetherLocalAnimId = null;
  if (togetherStreamTimer) clearInterval(togetherStreamTimer);
  if (togetherChannel) togetherChannel.close();
  togetherChannel = null;
  if (activeMediaCall) {
    try { activeMediaCall.close(); } catch {}
    activeMediaCall = null;
  }
  togetherRemoteVideo.srcObject = null;
  togetherRemoteVideo.classList.add("hidden");
  if (activePeerConn) {
    try { activePeerConn.close(); } catch {}
    activePeerConn = null;
  }
  if (activePeer) {
    try { activePeer.destroy(); } catch {}
    activePeer = null;
  }
  if (togetherRoomId && typeof window.Peer === "undefined") {
    fetch(`/api/room/${togetherRoomId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ peerId: togetherPeerId, leave: true })
    }).catch(() => {});
  }
  studioTogetherView.classList.add("hidden");
  studioCaptureView.classList.remove("hidden");
}

async function runTogetherCountdown(broadcast) {
  if (broadcast) {
    if (activePeerConn && activePeerConn.open) {
      activePeerConn.send({ type: "snap" });
    } else if (togetherRoomId && typeof window.Peer === "undefined") {
      togetherLastSnapId = Date.now() + 5000;
      fetch(`/api/room/${togetherRoomId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ peerId: togetherPeerId, triggerSnap: true })
      }).catch(() => {});
    }
  }
  if (timerDelaySec > 0) {
    togetherCountdown.classList.remove("hidden");
    for (let c = timerDelaySec; c >= 1; c--) {
      togetherCountdown.textContent = String(c);
      await sleep(750);
    }
    togetherCountdown.classList.add("hidden");
  }

  // Combine Kamu (left) + Teman (right) into a single 640x480 slot frame
  drawTogetherLocalFrame();
  const combined = document.createElement("canvas");
  combined.width = 640;
  combined.height = 480;
  const ctx = combined.getContext("2d");
  ctx.drawImage(togetherLocalCanvas, 0, 0, 320, 480);
  if (togetherRemoteVideo.readyState >= 2) {
    drawImageCover(ctx, togetherRemoteVideo, 320, 0, 320, 480);
  } else {
    ctx.drawImage(togetherRemoteCanvas, 320, 0, 320, 480);
  }

  slotImages[selectedSlotIndex] = combined;
  const nextEmpty = slotImages.findIndex((item) => item === null);
  if (nextEmpty !== -1) selectedSlotIndex = nextEmpty;

  renderTogetherSlotGrid();
  renderSlotGrid();
}

btnDuoRoom.addEventListener("click", () => openTogetherView());
btnTogetherExit.addEventListener("click", exitTogetherView);
btnTogetherSwitchCam.addEventListener("click", () => {
  isMirrored = !isMirrored;
  videoPreview.classList.toggle("mirrored", isMirrored);
  virtualCanvas.classList.toggle("mirrored", isMirrored);
  togetherLocalVideo.classList.toggle("mirrored", isMirrored);
});

document.querySelectorAll(".t-layout-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    setLayout(btn.dataset.layout);
    renderTogetherSlotGrid();
    if (activePeerConn && activePeerConn.open) {
      activePeerConn.send({ type: "layout", layout: btn.dataset.layout });
    }
  });
});

document.querySelectorAll(".t-timer-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    timerDelaySec = Number(btn.dataset.delay) || 0;
    renderTogetherSlotGrid();
  });
});

btnTogetherContinue.addEventListener("click", () => {
  exitTogetherView();
  studioCaptureView.classList.add("hidden");
  studioFrameView.classList.remove("hidden");
  const curFrame = FRAMES[themeSelect.value] || FRAMES.clean_white;
  selectedTemplateLabel.textContent = `Dipilih: ${curFrame.name}`;
  buildEditorTemplates();
  renderStrip();
  startStripAnimationIfNeeded();
});

btnTogetherReset.addEventListener("click", () => {
  slotImages = slotImages.map(() => null);
  selectedSlotIndex = 0;
  renderTogetherSlotGrid();
  renderSlotGrid();
});

btnSnapTogether.addEventListener("click", () => runTogetherCountdown(true));

btnCopyInviteLink.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(togetherInviteUrl.value);
    const prev = btnCopyInviteLink.textContent;
    btnCopyInviteLink.textContent = "Link Tersalin ✓";
    setTimeout(() => {
      btnCopyInviteLink.textContent = prev;
    }, 1500);
  } catch {
    // Ignore clipboard errors
  }
});

btnShareInviteLink.addEventListener("click", async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Foto Bareng di HUGO!",
        text: `Gabung ke ruang photobooth kode ${togetherRoomId}`,
        url: togetherInviteUrl.value
      });
      return;
    } catch {
      // Fallback to copy
    }
  }
  btnCopyInviteLink.click();
});

btnJoinByCode.addEventListener("click", () => {
  const code = joinCodeInput.value.trim().toUpperCase();
  if (code.length >= 4) {
    openTogetherView(code, true);
    joinCodeInput.value = "";
  }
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
setLayout("1x2");
renderStrip();

// Auto-open Together Mode if ?room=CODE is in URL
const urlParams = new URLSearchParams(window.location.search);
const initialRoom = urlParams.get("room");
if (initialRoom) {
  openBooth();
  openTogetherView(initialRoom, true);
}
