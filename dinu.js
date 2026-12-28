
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

// Relationship starting date:
// August 12, 2025

const startDate = new Date(2025, 7, 12);

function updateLoveCounter() {

    const today = new Date();

    const now = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const counter = document.getElementById("loveCounter");

    if (now < startDate) {

        const daysLeft = Math.ceil(
            (startDate - now) / 86400000
        );

        counter.textContent =
            "Our story begins in " + daysLeft + " days";

        return;

    }

    let years =
        now.getFullYear() - startDate.getFullYear();

    let months =
        now.getMonth() - startDate.getMonth();

    let days =
        now.getDate() - startDate.getDate();


    if (days < 0) {

        months--;

        const previousMonthDays = new Date(
            now.getFullYear(),
            now.getMonth(),
            0
        ).getDate();

        days += previousMonthDays;

    }


    if (months < 0) {

        years--;

        months += 12;

    }


    const result = [];

    if (years > 0) {

        result.push(
            years + (years === 1 ? " year" : " years")
        );

    }

    if (months > 0) {

        result.push(
            months + (months === 1 ? " month" : " months")
        );

    }

    if (days > 0 || result.length === 0) {

        result.push(
            days + (days === 1 ? " day" : " days")
        );

    }


    counter.textContent = result.join(" and ");

}

updateLoveCounter();

setInterval(updateLoveCounter, 60000);


// ======================================
// 3. DARK / LIGHT MODE
// ======================================

const themeToggle =
    document.getElementById("themeToggle");

let savedTheme =
    localStorage.getItem("dinuTheme") || "light";


function applyTheme() {

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

        themeToggle.textContent = "☀ Light Mode";

    } else {

        document.body.classList.remove("dark-mode");

        themeToggle.textContent = "☾ Dark Mode";

    }

}


themeToggle.addEventListener("click", () => {

    savedTheme =
        savedTheme === "light" ? "dark" : "light";

    localStorage.setItem("dinuTheme", savedTheme);

    applyTheme();

});

applyTheme();


// ======================================
// 4. PHOTO GALLERY
// ======================================

const photoInput =
    document.getElementById("photoInput");

const gallery =
    document.getElementById("gallery");

let db;

let photoURLs = [];


// Open IndexedDB

function openPhotoDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(
            "DinuLoveGallery",
            1
        );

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

        request.onerror = () => {

            reject(request.error);

        };

    });

}


// Save photo

function savePhoto(blob) {

    return new Promise((resolve, reject) => {

        const transaction =
            db.transaction("photos", "readwrite");

        const request =
            transaction.objectStore("photos").add({

                image: blob,

                date: new Date().toISOString()

            });

        request.onsuccess = () => resolve(request.result);

        request.onerror = () => reject(request.error);

    });

}


// Get photos

function getAllPhotos() {

    return new Promise((resolve, reject) => {

        const transaction =
            db.transaction("photos", "readonly");

        const request =
            transaction.objectStore("photos").getAll();

        request.onsuccess = () => resolve(request.result);

        request.onerror = () => reject(request.error);

    });

}


// Delete photo

function deletePhoto(id) {

    return new Promise((resolve, reject) => {

        const transaction =
            db.transaction("photos", "readwrite");

        const request =
            transaction.objectStore("photos").delete(id);

        request.onsuccess = () => resolve();

        request.onerror = () => reject(request.error);

    });

}


// Display gallery

function renderGallery(photos) {

    photoURLs.forEach(url => {

        URL.revokeObjectURL(url);

    });

    photoURLs = [];

    gallery.innerHTML = "";


    if (photos.length === 0) {

        const empty = document.createElement("div");

        empty.className = "empty";

        const symbol = document.createElement("span");

        symbol.textContent = "♡";

        const paragraph = document.createElement("p");

        paragraph.textContent =
            "Our memories will appear here.";

        empty.appendChild(symbol);

        empty.appendChild(paragraph);

        gallery.appendChild(empty);

        return;

    }


    photos.forEach(photo => {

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

        remove.setAttribute(
            "aria-label",
            "Delete photo"
        );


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


// Load gallery

async function loadGallery() {

    const photos = await getAllPhotos();

    renderGallery(photos);

}


// Upload photos

photoInput.addEventListener("change", async (event) => {

    const files = Array.from(event.target.files);

    for (const file of files) {

        if (!file.type.startsWith("image/")) continue;

        try {

            await savePhoto(file);

        } catch (error) {

            alert(
                "Could not save photo. Browser storage may be full."
            );

            break;

        }

    }

    await loadGallery();

    photoInput.value = "";

});


// ======================================
// 5. SPECIAL MESSAGES
// ======================================

const messageInput =
    document.getElementById("messageInput");

const saveMessage =
    document.getElementById("saveMessage");

const messagesContainer =
    document.getElementById("messages");


let messages = [];


try {

    messages = JSON.parse(
        localStorage.getItem("dinuLoveMessages") || "[]"
    );

    if (!Array.isArray(messages)) {

        messages = [];

    }

} catch {

    messages = [];

}


// Display messages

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


// Save messages

function saveMessages() {

    localStorage.setItem(
        "dinuLoveMessages",
        JSON.stringify(messages)
    );

    displayMessages();

}


// Save button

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

    } catch (error) {

        messages.shift();

        alert("Could not save note. Storage may be full.");

    }

});


displayMessages();


// ======================================
// 6. INITIALIZE DATABASE
// ======================================

openPhotoDatabase()

    .then(loadGallery)

    .catch(error => {

        console.error(
            "Gallery database error:",
            error
        );

        gallery.textContent =
            "Gallery storage is unavailable in this browser.";

    });


// ======================================
// END - DINU & SANU
// ======================================
