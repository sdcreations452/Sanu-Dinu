// ======================================
// DINU & SANU ♡
// COMPLETE JAVASCRIPT
// ======================================

// ======================================
// 1. PASSWORD PROTECTION
// ======================================

const correctPassword = "sd0812";

const splash = document.getElementById("splash");
const mainContent = document.getElementById("mainContent");
const passwordInput = document.getElementById("passwordInput");
const enterBtn = document.getElementById("enterBtn");
const passwordError = document.getElementById("passwordError");

function checkPassword() {
    const enteredPassword = passwordInput.value;

    if (enteredPassword === correctPassword) {
        passwordError.classList.remove("show");
        splash.classList.add("hide");
        mainContent.style.display = "block";
        passwordInput.value = "";
        window.scrollTo(0, 0);
        maybeShowSpecialAd();
    } else {
        passwordError.classList.add("show");
        passwordInput.value = "";
        passwordInput.focus();
    }
}

enterBtn.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkPassword();
    }
});

// ======================================
// 2. LOVE COUNTER ♡
// ======================================

// Relationship starting date: August 12, 2025
const startDate = new Date(2025, 7, 12);

function updateLoveCounter() {
    const today = new Date();
    const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const counter = document.getElementById("loveCounter");
    const totalDaysText = document.getElementById("totalDaysText");

    if (now < startDate) {
        const daysLeft = Math.ceil((startDate - now) / 86400000);
        counter.innerHTML = `
            <div class="counter-unit-box">
                <span class="c-num">${daysLeft}</span>
                <span class="c-label">${daysLeft === 1 ? "Day Left" : "Days Left"}</span>
            </div>
        `;
        if (totalDaysText) {
            totalDaysText.textContent = `${daysLeft} ${daysLeft === 1 ? "day" : "days"} until our beginning`;
        }
        return;
    }

    const totalDays = Math.floor((now - startDate) / 86400000);

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {
        months--;
        const previousMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        days += previousMonthDays;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    let html = "";

    if (years > 0) {
        html += `
            <div class="counter-unit-box">
                <span class="c-num">${String(years).padStart(2, "0")}</span>
                <span class="c-label">${years === 1 ? "Year" : "Years"}</span>
            </div>
        `;
    }

    if (months > 0 || years > 0) {
        html += `
            <div class="counter-unit-box">
                <span class="c-num">${String(months).padStart(2, "0")}</span>
                <span class="c-label">${months === 1 ? "Month" : "Months"}</span>
            </div>
        `;
    }

    html += `
        <div class="counter-unit-box">
            <span class="c-num">${String(days).padStart(2, "0")}</span>
            <span class="c-label">${days === 1 ? "Day" : "Days"}</span>
        </div>
    `;

    counter.innerHTML = html;

    if (totalDaysText) {
        totalDaysText.textContent = `Total: ${totalDays.toLocaleString()} ${totalDays === 1 ? "day" : "days"} together ♡`;
    }
}

updateLoveCounter();
setInterval(updateLoveCounter, 60000);

// ======================================
// 2B. SPECIAL DAYS EFFECTS & AD POPUP
// ======================================

// Preview keys: "01-01", "02-11", "02-14", "05-25", "08-12", or null for live date
const TEST_SPECIAL_KEY = null;

const SPECIAL_DAYS = {
    "01-01": {
        image: "year.png",
        icon: "🎆",
        title: "Happy New Year!",
        subtitle: "A brand new year of love, dreams, and memories for Dinu & Sanu.",
        message: "Happy New Year, Dinu & Sanu!",
        particles: ["🎆", "✨", "🥂", "🎇", "✧"]
    },
    "02-11": {
        image: "sanu.png",
        icon: "🎂",
        title: "Happy Birthday Sanu!",
        subtitle: "Wishing the sweetest day to our favorite person.",
        message: "Happy Birthday Sanu! ♡",
        particles: ["🎂", "🎀", "💖", "✨", "🌸"]
    },
    "02-14": {
        image: "valentine.png",
        icon: "💘",
        title: "Happy Valentine's Day!",
        subtitle: "Every day feels like Valentine's with you.",
        message: "Happy Valentine's Day!",
        particles: ["💘", "❤️", "💕", "🌹", "♡"]
    },
    "05-25": {
        image: "dinu.png",
        icon: "🎉",
        title: "Happy Birthday Dinu!",
        subtitle: "May your day shine as bright as your heart.",
        message: "Happy Birthday Dinu! ♡",
        particles: ["🎉", "🎂", "💜", "✨", "🎈"]
    },
    "08-12": {
        image: "image.png",
        icon: "💍",
        title: "Happy Anniversary!",
        subtitle: "Celebrating our love story, today and always.",
        message: "Happy Anniversary, My Love!",
        particles: ["💍", "💞", "🌹", "✧", "🥂"]
    }
};

let activeSpecialConfig = null;
let specialAdShownThisSession = false;

function openSpecialAd(config) {
    if (!config) return;
    const modal = document.getElementById("specialAdModal");
    const imgEl = document.getElementById("specialAdImage");
    const titleEl = document.getElementById("specialAdTitle");
    const subEl = document.getElementById("specialAdSubtitle");

    if (!modal || !imgEl || !titleEl || !subEl) return;

    imgEl.src = config.image;
    imgEl.alt = config.title;
    titleEl.textContent = config.title;
    subEl.textContent = config.subtitle;
    modal.hidden = false;
}

function closeSpecialAd() {
    const modal = document.getElementById("specialAdModal");
    if (modal) modal.hidden = true;
}

function maybeShowSpecialAd() {
    if (activeSpecialConfig && !specialAdShownThisSession) {
        specialAdShownThisSession = true;
        setTimeout(() => openSpecialAd(activeSpecialConfig), 350);
    }
}

function applySpecialDayEffect() {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const key = TEST_SPECIAL_KEY || `${mm}-${dd}`;
    const config = SPECIAL_DAYS[key] || null;
    activeSpecialConfig = config;

    const banner = document.getElementById("specialBanner");
    const iconEl = document.getElementById("specialIcon");
    const textEl = document.getElementById("specialText");
    const layer = document.getElementById("specialEffectLayer");

    if (layer) layer.innerHTML = "";

    if (!config) {
        if (banner) banner.hidden = true;
        return;
    }

    if (banner && iconEl && textEl) {
        iconEl.textContent = config.icon;
        textEl.textContent = config.message;
        banner.hidden = false;
    }

    if (!layer) return;

    const count = 28;
    for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = "special-particle";
        el.textContent = config.particles[i % config.particles.length];

        const left = Math.random() * 100;
        const duration = 6 + Math.random() * 7;
        const delay = -(Math.random() * duration);
        const size = 16 + Math.random() * 16;
        const drift = (Math.random() - 0.5) * 140;
        const spin = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 360);

        el.style.left = `${left}%`;
        el.style.fontSize = `${size}px`;
        el.style.animationDuration = `${duration}s`;
        el.style.animationDelay = `${delay}s`;
        el.style.setProperty("--drift", `${drift}px`);
        el.style.setProperty("--spin", `${spin}deg`);

        layer.appendChild(el);
    }
}

document.getElementById("closeSpecialAd")?.addEventListener("click", closeSpecialAd);
document.getElementById("specialAdAction")?.addEventListener("click", closeSpecialAd);
document.getElementById("openSpecialAdBtn")?.addEventListener("click", () => {
    openSpecialAd(activeSpecialConfig);
});
document.getElementById("specialAdModal")?.addEventListener("click", (event) => {
    if (event.target.id === "specialAdModal") closeSpecialAd();
});

applySpecialDayEffect();

// ======================================
// 3. PHOTO GALLERY
// ======================================

const photoInput = document.getElementById("photoInput");
const gallery = document.getElementById("gallery");

let db;
let photoURLs = [];

function openPhotoDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open("DinuLoveGallery", 1);

        request.onupgradeneeded = (event) => {
            const database = event.target.result;
            if (!database.objectStoreNames.contains("photos")) {
                database.createObjectStore("photos", {
                    keyPath: "id",
                    autoIncrement: true
                });
            }
        };

        request.onsuccess = () => {
            db = request.result;
            resolve(db);
        };

        request.onerror = () => reject(request.error);
    });
}

function savePhoto(blob) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction("photos", "readwrite");
        const request = transaction.objectStore("photos").add({
            image: blob,
            date: new Date().toISOString()
        });
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function getAllPhotos() {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction("photos", "readonly");
        const request = transaction.objectStore("photos").getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function deletePhoto(id) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction("photos", "readwrite");
        const request = transaction.objectStore("photos").delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

function renderGallery(photos) {
    photoURLs.forEach((url) => URL.revokeObjectURL(url));
    photoURLs = [];
    gallery.innerHTML = "";

    if (photos.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty";

        const symbol = document.createElement("span");
        symbol.textContent = "♡";

        const paragraph = document.createElement("p");
        paragraph.textContent = "Our memories will appear here.";

        empty.appendChild(symbol);
        empty.appendChild(paragraph);
        gallery.appendChild(empty);
        return;
    }

    photos.forEach((photo) => {
        const card = document.createElement("div");
        card.className = "photo-card";

        const img = document.createElement("img");
        const url = URL.createObjectURL(photo.image);
        photoURLs.push(url);
        img.src = url;
        img.alt = "Dinu and Sanu memory";

        const remove = document.createElement("button");
        remove.className = "delete-photo";
        remove.textContent = "×";
        remove.setAttribute("aria-label", "Delete photo");

        remove.addEventListener("click", async () => {
            if (confirm("Delete this memory?")) {
                await deletePhoto(photo.id);
                loadGallery();
            }
        });

        card.appendChild(img);
        card.appendChild(remove);
        gallery.appendChild(card);
    });
}

async function loadGallery() {
    const photos = await getAllPhotos();
    renderGallery(photos);
}

photoInput.addEventListener("change", async (event) => {
    const files = Array.from(event.target.files);

    for (const file of files) {
        if (!file.type.startsWith("image/")) continue;
        try {
            await savePhoto(file);
        } catch {
            alert("Could not save photo. Browser storage may be full.");
            break;
        }
    }

    await loadGallery();
    photoInput.value = "";
});

// ======================================
// 4. SPECIAL MESSAGES
// ======================================

const messageInput = document.getElementById("messageInput");
const saveMessage = document.getElementById("saveMessage");
const messagesContainer = document.getElementById("messages");

let messages = [];

try {
    messages = JSON.parse(localStorage.getItem("dinuLoveMessages") || "[]");
    if (!Array.isArray(messages)) messages = [];
} catch {
    messages = [];
}

function displayMessages() {
    messagesContainer.innerHTML = "";

    messages.forEach((message, index) => {
        const card = document.createElement("div");
        card.className = "message-card";

        const text = document.createElement("p");
        text.textContent = message.text;

        const date = document.createElement("small");
        date.textContent = message.date;

        const remove = document.createElement("button");
        remove.className = "delete-message";
        remove.textContent = "Delete note";

        remove.addEventListener("click", () => {
            if (confirm("Delete this note?")) {
                messages.splice(index, 1);
                saveMessages();
            }
        });

        card.appendChild(text);
        card.appendChild(date);
        card.appendChild(remove);
        messagesContainer.appendChild(card);
    });
}

function saveMessages() {
    localStorage.setItem("dinuLoveMessages", JSON.stringify(messages));
    displayMessages();
}

saveMessage.addEventListener("click", () => {
    const text = messageInput.value.trim();

    if (!text) {
        alert("Please write a little note first.");
        return;
    }

    messages.unshift({
        text: text,
        date: new Date().toLocaleString()
    });

    try {
        saveMessages();
        messageInput.value = "";
    } catch {
        messages.shift();
        alert("Could not save note. Storage may be full.");
    }
});

displayMessages();

// ======================================
// 5. INITIALIZE DATABASE
// ======================================

openPhotoDatabase()
    .then(loadGallery)
    .catch((error) => {
        console.error("Gallery database error:", error);
        gallery.textContent = "Gallery storage is unavailable in this browser.";
    });
