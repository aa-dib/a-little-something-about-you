// A LITTLE SOMETHING ABOUT YOU
// Interaksi website: hadiah, musik, galeri, kartu, surat, undangan.

const giftScreen = document.getElementById("giftScreen");
const mainContent = document.getElementById("mainContent");
const giftWrap = document.getElementById("giftWrap");
const openGiftButton = document.getElementById("openGift");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicState = document.getElementById("musicState");

// GANTI ISI SURAT DI BAGIAN INI JIKA INGIN MENGEDITNYA.
const letter = `Hallo Ayy,

Jujur aku ga pernah ngerasa nemuin kata kata yang tepat buat jelasin gimana kamu sebenernya berarti banget buat aku. Banyak perasaan yang mungkin terlalu dalam buat aku ungkapin dan sering juga aku ngerasa kata kata aja kayanya ga pernah cukup.

Aku ga pernah berharap apapun tapi entah gimana, hadirnya kamu aja tuh selalu jadi hal yang bikin aku excited. Ada waktu aku senyum tanpa alasan yang jelas dan kadang aku juga sadar kamu alasan di balik senyum ga jelas aku itu. Kamu punya cara buat aku jadi ngerasa di pahami, bahkan pas aku gatau gimana mengekspresikan diri aku yang seharusnya.

Kamu juga bukan cuman orang yang mau aku ajak ngobrol pas aku lagi ada waktu luang doang, rasanya tuh mau aku ajak setiap kali aku bisa ngajak kamu. Jujur sama kamu tuh aku ngerasa kadang di hari-hari aku yang berat sedikit ngobrol atau ketemu sama kamu tuh jadi ringan dan ga ngerasa cape.

Bagian pulang sekolah bareng kamu dari awal kita ketemu itu juga jadi bagian yang sampe sekarang aku seneng masih bisa di lakuin ya walaupun ga sering.

Di sini aku cuman mau ungkapin apa yang aku rasa selama ini. Apapun kedepannya nanti, harapan aku kita selalu bisa jadi teman kaya gini yaa. Dan aku juga mau bilang makasih sebanyak banyak nya karena udh mau berteman sama aku. Walaupun aku udh ngomong ini beberapa kali, tapi aku ga ada bosen nya buat bilang makasih.

Untuk penutupnya...

Selamat hari lahir untuk Ais, keberkahan selalu menyertai.
Every moment we spend together is a gift. Wishing you another year filled with warmth, love, and peace. 🤍🤍`;


// Membuat confetti saat hadiah dibuka.
function createGiftConfetti() {
  const colors = [
    "#d7aaaa",
    "#94715f",
    "#e6d5c8",
    "#fffaf2",
    "#c6a77b"
  ];

  const total = 32;

  for (let i = 0; i < total; i++) {
    const piece = document.createElement("span");

    piece.classList.add("confetti-piece");

    piece.style.setProperty(
      "--x",
      `${Math.random() * 90 + 5}%`
    );

    piece.style.setProperty(
      "--size",
      `${Math.random() * 7 + 5}px`
    );

    piece.style.setProperty(
      "--confetti-color",
      colors[Math.floor(Math.random() * colors.length)]
    );

    piece.style.setProperty(
      "--drift",
      `${Math.random() * 240 - 120}px`
    );

    piece.style.setProperty(
      "--fall",
      `${Math.random() * 220 + 100}px`
    );

    piece.style.setProperty(
      "--rotation",
      `${Math.random() * 720 - 360}deg`
    );

    piece.style.setProperty(
      "--delay",
      `${Math.random() * 0.25}s`
    );

    giftScreen.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 3000);
  }
}

// Buka hadiah dan mulai musik setelah klik (browser mengizinkan audio setelah interaksi).
openGiftButton.addEventListener("click", async () => {
  giftWrap.classList.add("open");

  // Tambahkan confetti saat kado dibuka.
  createGiftConfetti();
  openGiftButton.disabled = true;
  openGiftButton.textContent = "A little surprise for you ♡";

  try {
    await music.play();
    musicState.textContent = "PLAYING";
    musicToggle.setAttribute("aria-label", "Jeda musik");
  } catch (error) {
    musicState.textContent = "TAP TO PLAY";
  }

  setTimeout(() => {
    giftScreen.classList.add("is-hidden");
    mainContent.classList.remove("is-hidden");
    document.getElementById("birthday").scrollIntoView({ behavior: "smooth" });
  }, 1150);
});

// Tombol play/pause musik.
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicState.textContent = "PLAYING";
      musicToggle.setAttribute("aria-label", "Jeda musik");
    } catch (error) {
      musicState.textContent = "UNAVAILABLE";
    }
  } else {
    music.pause();
    musicState.textContent = "PAUSED";
    musicToggle.setAttribute("aria-label", "Putar musik");
  }
});

// Progress bar mengikuti posisi scroll.
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  document.getElementById("progressBar").style.width = `${progress}%`;
});

// Kartu apresiasi dapat dibuka/tutup.
document.querySelectorAll(".note-card").forEach((card) => {
  card.addEventListener("click", () => {
    const isOpen = card.classList.toggle("is-open");
    card.setAttribute("aria-expanded", String(isOpen));
  });
});

// Galeri foto: buka foto besar.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".gallery-photo").forEach((photo) => {
  photo.addEventListener("click", () => {
    lightboxImage.src = photo.dataset.full;
    lightbox.classList.add("visible");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("visible");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// Animasi amplop dan pengetikan surat.
const openLetterButton = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const letterPaper = document.getElementById("letterPaper");
const letterText = document.getElementById("letterText");
const showFullLetterButton = document.getElementById("showFullLetter");
let typingTimer;

function typeLetter() {
  clearInterval(typingTimer);
  letterText.textContent = "";
  let index = 0;
  typingTimer = setInterval(() => {
    letterText.textContent += letter.charAt(index);
    index += 1;
    if (index >= letter.length) clearInterval(typingTimer);
  }, 24);
}

openLetterButton.addEventListener("click", () => {
  envelope.classList.add("open");
  openLetterButton.classList.add("is-hidden");
  setTimeout(() => {
    letterPaper.classList.add("visible");
    typeLetter();
  }, 450);
});

showFullLetterButton.addEventListener("click", () => {
  clearInterval(typingTimer);
  letterText.textContent = letter;
  showFullLetterButton.classList.add("is-hidden");
});

// Tombol undangan hanya menampilkan respons di halaman, tidak mengirim pesan.
document.querySelectorAll(".choice-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("responseMessage").textContent = button.dataset.response;
  });
});

// Kembali ke awal.
document.getElementById("backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
