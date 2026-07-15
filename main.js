/* ==========================================================
   1. PENGATURAN UTAMA (Silakan Sesuaikan)
========================================================== */
const PASSWORD = "09062026";

// Ganti tanggal jadian/kenalan kalian di sini (Format: YYYY-MM-DD)
const tanggalJadian = new Date("2026/06/09 00:00:00").getTime();

/* ==========================================================
   2. DEKLARASI ELEMEN HTML
========================================================== */
const loader = document.getElementById("loader");
const passwordScreen = document.getElementById("passwordScreen");
const website = document.getElementById("website");
const loginBtn = document.getElementById("loginBtn");
const passwordInput = document.getElementById("password");
const openBtn = document.getElementById("openBtn");

const bgMusic = document.getElementById("bgMusic");
const mainGallery = document.getElementById("mainGallery");
const barcodeScreen = document.getElementById("barcodeScreen");
const nextToBarcodeBtn = document.getElementById("nextToBarcodeBtn");

const giftScreen = document.getElementById("giftScreen");
const openGiftBtn = document.getElementById("openGiftBtn");

/* ==========================================================
   3. AUDIO AUTO-PLAY BYPASS
========================================================== */
document.body.addEventListener("click", function() {
    if (bgMusic && bgMusic.paused) {
        bgMusic.play().catch(e => console.log("Menunggu interaksi pertama..."));
    }
}, { once: true });

/* ==========================================================
   4. LOADING SCREEN TIMER
========================================================== */
window.addEventListener("load", function () {
    setTimeout(() => {
        if(loader) loader.style.display = "none";
        if(passwordScreen) passwordScreen.style.display = "flex";
    }, 3000);
});

/* ==========================================================
   5. SISTEM LOGIN PASSWORD
========================================================== */
if(loginBtn) loginBtn.addEventListener("click", login);
if(passwordInput) {
    passwordInput.addEventListener("keypress", function(e) {
        if(e.key === "Enter") login();
    });
}

function login() {
    const input = passwordInput.value.trim();
    if(input === PASSWORD) {
        passwordScreen.style.opacity = "0";
        setTimeout(() => {
            passwordScreen.style.display = "none";
            website.style.display = "block";
        }, 500);
    } else {
        passwordInput.value = "";
        passwordInput.focus();
        alert("❌ Password salah Sayang ❤️");
    }
}

/* ==========================================================
   6. TOMBOL MULAI & OVERLAY TYPEWRITER
========================================================== */
if(openBtn) {
    openBtn.addEventListener("click", function() {
        showMessage();
    });
}

function showMessage() {
    const overlay = document.createElement("div");
    overlay.id = "overlayMessage";
    overlay.innerHTML = `
        <div class="messageBox">
            <h1>❤️</h1>
            <h2>Hai Sayang...</h2>
            <p id="typing"></p>
            <button id="closeMessage">Buka Hadiah ❤️</button>
        </div>
    `;
    document.body.appendChild(overlay);

    typeWriter(
        "typing",
        "Aku sudah menyiapkan sebuah hadiah kecil untukmu. Terima kasih ya sudah hadir di hidupku dan menjadi alasan aku tersenyum setiap hari. Mari kita lihat kejutannya... ❤️"
    );

    document.getElementById("closeMessage").onclick = function() {
        overlay.remove();
        showGiftScreen();
    };
}

function typeWriter(id, text) {
    let i = 0;
    const element = document.getElementById(id);
    function typing() {
        if(i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, 40);
        }
    }
    typing();
}

/* ==========================================================
   7. FITUR 3: HALAMAN ANIMASI BUKA KADO
========================================================== */
function showGiftScreen() {
    website.style.opacity = "0";
    setTimeout(() => {
        website.style.display = "none";
        giftScreen.style.display = "flex";
    }, 500);

    if(openGiftBtn) {
        openGiftBtn.onclick = function() {
            giftScreen.style.opacity = "0";
            giftScreen.style.transition = "opacity 0.8s";
            setTimeout(() => {
                giftScreen.style.display = "none";
                startMainContent();
            }, 800);
        };
    }
}

/* ==========================================================
   8. MASUK KE GALERI UTAMA & AKTIFKAN EFEK
========================================================== */
function startMainContent() {
    if(mainGallery) {
        mainGallery.style.display = "block";
        setTimeout(() => {
            mainGallery.style.opacity = "1";
        }, 100);
    }
    startFallingHearts();
    startLoveTimer();
    startFireworks();
    initPhotoModal(); // Aktifkan fitur klik cerita foto
}

/* ==========================================================
   9. FITUR 1: LOVE TIMER (HITUNG WAKTU BERSAMA)
========================================================== */
function startLoveTimer() {
    const timerText = document.getElementById("timerText");
    if(!timerText) return;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    setInterval(() => {
        const now = new Date().getTime();
        const distance = now - tanggalJadian;

        if(distance < 0) {
            timerText.innerHTML = "Menunggu hari bahagia... ❤️";
            return;
        }

        const d = Math.floor(distance / day);
        const h = Math.floor((distance % day) / hour);
        const m = Math.floor((distance % hour) / minute);
        const s = Math.floor((distance % minute) / second);

        timerText.innerHTML = `${d} Hari, ${h} Jam, ${m} Menit, ${s} Detik`;
    }, 1000);
}

/* ==========================================================
   10. FITUR 2: EFEK KEMBANG API
========================================================== */
function startFireworks() {
    const colors = ["#ff4d6d", "#ffb3c1", "#fff", "#f9e076", "#ff758f"];
    setInterval(() => {
        const firework = document.createElement("div");
        firework.classList.add("firework-particle");
        
        firework.style.left = Math.random() * 100 + "vw";
        firework.style.top = Math.random() * 80 + "vh";
        
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        firework.style.backgroundColor = randomColor;
        firework.style.boxShadow = `0 0 10px ${randomColor}`;
        
        document.body.appendChild(firework);
        setTimeout(() => { firework.remove(); }, 1200);
    }, 500);
}

/* ==========================================================
   11. EFEK HUJAN HATI
========================================================== */
function startFallingHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.classList.add("falling-heart");

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 3 + 3 + "s";
        heart.style.fontSize = Math.random() * 10 + 15 + "px";

        document.body.appendChild(heart);
        setTimeout(() => { heart.remove(); }, 6000);
    }, 300);
}

/* ==========================================================
   12. FITUR BARU: JENDELA DETAIL FOTO & CERITA (MODAL)
========================================================== */
function initPhotoModal() {
    const containers = document.querySelectorAll('.photo-container');
    const modal = document.getElementById('photoModal');
    const mediaContainer = document.getElementById('modalMediaContainer');
    const modalText = document.getElementById('modalText');
    const closeBtn = document.querySelector('.close-modal');

    if(!modal || !mediaContainer || !modalText) return;

    containers.forEach(box => {
        box.addEventListener('click', () => {
            const textStory = box.getAttribute('data-text') || "Momen spesial kita ❤️";
            const img = box.querySelector('img');
            const vid = box.querySelector('video');

            mediaContainer.innerHTML = ''; // Bersihkan kontainer modal

            if (img) {
                const cloneImg = img.cloneNode(true);
                mediaContainer.appendChild(cloneImg);
            } else if (vid) {
                const cloneVid = vid.cloneNode(true);
                cloneVid.muted = false; // Aktifkan suara di dalam pop-up
                cloneVid.controls = true; // Munculkan tombol play/pause
                mediaContainer.appendChild(cloneVid);
            }

            modalText.innerText = textStory;
            modal.classList.add('show');
        });
    });

    const closeModal = () => {
        modal.classList.remove('show');
        const activeVid = mediaContainer.querySelector('video');
        if(activeVid) activeVid.pause();
    };

    if(closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

/* ==========================================================
   13. NAVIGASI KE HALAMAN BARCODE / WHATSAPP
========================================================== */
if(nextToBarcodeBtn) {
    nextToBarcodeBtn.addEventListener("click", function() {
        mainGallery.style.opacity = "0";
        setTimeout(() => {
            mainGallery.style.display = "none";
            barcodeScreen.style.display = "flex";
            setTimeout(() => {
                barcodeScreen.style.opacity = "1";
            }, 100);
        }, 1000);
    });
}