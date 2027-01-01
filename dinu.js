const correctPassword = "sd0812";
const startDate = new Date(2025, 7, 12);

// Preview keys: "01-01", "02-11", "02-14", "05-25", "08-12", or null for live date
const TEST_SPECIAL_KEY = null;

// Special day card & effects stay active only before 09:00 AM local time
const SPECIAL_CUTOFF_HOUR = 9;

const SPECIAL_DAYS = {
    "01-01": {
        image: "year.png",
        icon: "🎆",
        title: "Happy New Year!",
        subtitle: "A brand new year of love, dreams, and memories for Dinu & Sanu.",
        message: "Happy New Year, Dinu & Sanu!",
        particles: [
            "✧", "✦", "⋆", "⟡",
            "✩", "❀", "ꕤ", "♡",
            "⊹", "˚", "₊", "｡",
            "❋", "༄", "☾", "❥"
        ]
    },
    "02-11": {
        image: "sanu.png",
        icon: "🎂",
        title: "Happy Birthday Sanu!",
        subtitle: "Wishing the sweetest day to our favorite person.",
        message: "Happy Birthday Sanu! ♡",
        particles: [
            "✧", "✦", "⋆", "⟡",
            "✩", "❀", "ꕤ", "♡",
            "⊹", "˚", "₊", "｡",
            "❋", "༄", "☾", "❥"
        ]
    },
    "02-14": {
        image: "valentine.png",
        icon: "💘",
        title: "Happy Valentine's Day!",
        subtitle: "Every day feels like Valentine's with you.",
        message: "Happy Valentine's Day!",
        particles: [
            "✧", "✦", "⋆", "⟡",
            "✩", "❀", "ꕤ", "♡",
            "⊹", "˚", "₊", "｡",
            "❋", "༄", "☾", "❥"
        ]
    },
    "05-25": {
        image: "dinu.png",
        icon: "🎉",
        title: "Happy Birthday Dinu!",
        subtitle: "May your day shine as bright as your heart.",
        message: "Happy Birthday Dinu! ♡",
        particles: [
            "✧", "✦", "⋆", "⟡",
            "✩", "❀", "ꕤ", "♡",
            "⊹", "˚", "₊", "｡",
            "❋", "༄", "☾", "❥"
        ]
    },
    "08-12": {
        image: "8-12.png",
        icon: "💍",
        title: "Happy Anniversary!",
        subtitle: "Celebrating our love story, today and always.",
        message: "Happy Anniversary, My Love!",
        particles: [
            "💍", "💞", "🌹", "✧", "✦", "⋆", "⟡",
            "✩", "❀", "ꕤ", "♡",
            "⊹", "˚", "₊", "｡",
            "❋", "༄", "☾", "❥"
        ]
    }
};

// 1. PASSWORD (optional if #splash exists on the same page)
const splash = document.getElementById("splash");
const mainContent = document.getElementById("mainContent");
const passwordInput = document.getElementById("passwordInput");
const enterBtn = document.getElementById("enterBtn");
const passwordError = document.getElementById("passwordError");

let activeSpecialConfig = null;
let specialAdShown = false;

function checkPassword() {
    if (!passwordInput || !splash || !mainContent) return;
    if (passwordInput.value === correctPassword) {
        passwordError?.classList.remove("show");
        splash.classList.add("hide");
        mainContent.style.display = "block";
        passwordInput.value = "";
        window.scrollTo(0, 0);
        if (activeSpecialConfig && !specialAdShown && isSpecialDayWindowActive()) {
            specialAdShown = true;
            setTimeout(() => openSpecialAd(activeSpecialConfig), 300);
        }
    } else {
        passwordError?.classList.add("show");
        passwordInput.value = "";
        passwordInput.focus();
    }
}

if (enterBtn && passwordInput) {
    enterBtn.addEventListener("click", checkPassword);
    passwordInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkPassword();
    });
}

// 2. COUNTER
function updateLoveCounter() {
    const today = new Date();
    const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const counter = document.getElementById("loveCounter");
    const totalDaysText = document.getElementById("totalDaysText");
    if (!counter || !totalDaysText) return;

    if (now < startDate) {
        const left = Math.ceil((startDate - now) / 86400000);
        counter.innerHTML = `<div class="counter-unit-box"><span class="c-num">${left}</span><span class="c-label">Days Left</span></div>`;
        totalDaysText.textContent = `${left} days until our beginning`;
        return;
    }

    const totalDays = Math.floor((now - startDate) / 86400000);
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    let html = "";
    if (years > 0) html += `<div class="counter-unit-box"><span class="c-num">${String(years).padStart(2, "0")}</span><span class="c-label">${years === 1 ? "Year" : "Years"}</span></div>`;
    if (months > 0 || years > 0) html += `<div class="counter-unit-box"><span class="c-num">${String(months).padStart(2, "0")}</span><span class="c-label">${months === 1 ? "Month" : "Months"}</span></div>`;
    html += `<div class="counter-unit-box"><span class="c-num">${String(days).padStart(2, "0")}</span><span class="c-label">${days === 1 ? "Day" : "Days"}</span></div>`;

    counter.innerHTML = html;
    totalDaysText.textContent = `Total: ${totalDays.toLocaleString()} ${totalDays === 1 ? "day" : "days"} together ♡`;
}
updateLoveCounter();

// 3. SPECIAL DAYS & AD
function isSpecialDayWindowActive(now = new Date()) {
    return now.getHours() < SPECIAL_CUTOFF_HOUR;
}

function openSpecialAd(cfg) {
    if (!cfg || !isSpecialDayWindowActive()) {
        closeSpecialAd();
        return;
    }
    const modal = document.getElementById("specialAdModal");
    if (!modal) return;
    const img = document.getElementById("specialAdImage");
    const title = document.getElementById("specialAdTitle");
    const subtitle = document.getElementById("specialAdSubtitle");
    if (img) {
        img.src = cfg.image;
        img.alt = cfg.title || "Special Day Card";
    }
    if (title) title.textContent = cfg.title;
    if (subtitle) subtitle.textContent = cfg.subtitle;
    modal.hidden = false;
}

function closeSpecialAd() {
    const modal = document.getElementById("specialAdModal");
    if (modal) modal.hidden = true;
}

function applySpecialDay() {
    const now = new Date();
    const isWindowActive = isSpecialDayWindowActive(now);
    const key = TEST_SPECIAL_KEY || `${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const cfg = isWindowActive ? (SPECIAL_DAYS[key] || null) : null;
    activeSpecialConfig = cfg;

    const banner = document.getElementById("specialBanner");
    const layer = document.getElementById("specialEffectLayer");
    if (layer) layer.innerHTML = "";

    if (!cfg) {
        if (banner) banner.hidden = true;
        closeSpecialAd();
        sessionStorage.removeItem("dinuSanuShowSpecialAd");
        return;
    }

    if (banner) {
        const iconEl = document.getElementById("specialIcon");
        const textEl = document.getElementById("specialText");
        if (iconEl) iconEl.textContent = cfg.icon;
        if (textEl) textEl.textContent = cfg.message;
        banner.hidden = false;
    }

    if (layer && Array.isArray(cfg.particles) && cfg.particles.length) {
        const frag = document.createDocumentFragment();
        for (let i = 0; i < 12; i++) {
            const el = document.createElement("span");
            el.className = "special-particle";
            el.textContent = cfg.particles[i % cfg.particles.length];
            const dur = 7 + (i % 5) * 1.5;
            el.style.left = `${(i * 8.3) % 96}%`;
            el.style.fontSize = `${18 + (i % 3) * 5}px`;
            el.style.animationDuration = `${dur}s`;
            el.style.animationDelay = `${-(i * 1.1)}s`;
            frag.appendChild(el);
        }
        layer.appendChild(frag);
    }

    if (!splash && sessionStorage.getItem("dinuSanuShowSpecialAd") === "true" && !specialAdShown) {
        sessionStorage.removeItem("dinuSanuShowSpecialAd");
        specialAdShown = true;
        setTimeout(() => openSpecialAd(cfg), 350);
    }
}
applySpecialDay();
setInterval(applySpecialDay, 30000);

document.getElementById("closeSpecialAd")?.addEventListener("click", closeSpecialAd);
document.getElementById("specialAdAction")?.addEventListener("click", closeSpecialAd);
document.getElementById("openSpecialAdBtn")?.addEventListener("click", () => openSpecialAd(activeSpecialConfig));
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSpecialAd();
});

// 4. PHOTOS (IndexedDB - runs only when gallery elements exist)
const photoInput = document.getElementById("photoInput");
const gallery = document.getElementById("gallery");
let db, photoURLs = [];

if (photoInput && gallery) {
    function openPhotoDB() {
        return new Promise((resolve, reject) => {
            if (!("indexedDB" in window)) {
                reject(new Error("IndexedDB not supported"));
                return;
            }
            const req = indexedDB.open("DinuLoveGallery", 1);
            req.onupgradeneeded = (e) => {
                const database = e.target.result;
                if (!database.objectStoreNames.contains("photos")) {
                    database.createObjectStore("photos", { keyPath: "id", autoIncrement: true });
                }
            };
            req.onsuccess = () => {
                db = req.result;
                resolve(db);
            };
            req.onerror = () => reject(req.error);
        });
    }

    function renderGallery(photos) {
        photoURLs.forEach((u) => URL.revokeObjectURL(u));
        photoURLs = [];
        gallery.innerHTML = "";

        if (!photos.length) {
            gallery.innerHTML = `<div class="empty"><span>♡</span><p>Our memories will appear here.</p></div>`;
            return;
        }

        const frag = document.createDocumentFragment();
        photos.forEach((p) => {
            const card = document.createElement("div");
            card.className = "photo-card";
            const img = document.createElement("img");
            const url = URL.createObjectURL(p.image);
            photoURLs.push(url);
            img.src = url;
            img.alt = "Dinu and Sanu memory";
            img.loading = "lazy";

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "delete-photo";
            btn.textContent = "×";
            btn.onclick = () => {
                if (!db || !confirm("Delete this memory?")) return;
                const tx = db.transaction("photos", "readwrite");
                tx.objectStore("photos").delete(p.id);
                tx.oncomplete = loadGallery;
            };

            card.append(img, btn);
            frag.appendChild(card);
        });
        gallery.appendChild(frag);
    }

    function loadGallery() {
        if (!db) return;
        const tx = db.transaction("photos", "readonly");
        const req = tx.objectStore("photos").getAll();
        req.onsuccess = () => renderGallery(req.result || []);
    }

    photoInput.addEventListener("change", (e) => {
        const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
        if (!files.length || !db) return;
        const tx = db.transaction("photos", "readwrite");
        const store = tx.objectStore("photos");
        files.forEach((file) => store.add({ image: file, date: new Date().toISOString() }));
        tx.oncomplete = () => {
            loadGallery();
            photoInput.value = "";
        };
    });

    openPhotoDB().then(loadGallery).catch(() => {
        gallery.textContent = "Gallery storage is unavailable in this browser.";
    });
}

// 5. NOTES
const messageInput = document.getElementById("messageInput");
const saveMessage = document.getElementById("saveMessage");
const messagesContainer = document.getElementById("messages");

function loadMessages() {
    try {
        const raw = localStorage.getItem("dinuLoveMessages") || "[]";
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

let messages = loadMessages();

function displayMessages() {
    if (!messagesContainer) return;
    messagesContainer.innerHTML = "";
    messages.forEach((m, i) => {
        const card = document.createElement("div");
        card.className = "message-card";
        const p = document.createElement("p");
        p.textContent = m.text;
        const small = document.createElement("small");
        small.textContent = m.date;
        const del = document.createElement("button");
        del.type = "button";
        del.className = "delete-message";
        del.textContent = "Delete note";
        del.onclick = () => {
            if (!confirm("Delete this note?")) return;
            messages.splice(i, 1);
            localStorage.setItem("dinuLoveMessages", JSON.stringify(messages));
            displayMessages();
        };
        card.append(p, small, del);
        messagesContainer.appendChild(card);
    });
}

if (saveMessage && messageInput) {
    saveMessage.addEventListener("click", () => {
        const text = messageInput.value.trim();
        if (!text) return alert("Please write a little note first.");
        messages.unshift({ text, date: new Date().toLocaleString() });
        localStorage.setItem("dinuLoveMessages", JSON.stringify(messages));
        messageInput.value = "";
        displayMessages();
    });
}

displayMessages();
