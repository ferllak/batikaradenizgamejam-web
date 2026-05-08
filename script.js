const nav = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const mobileMenuToggle = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

// Kaydırma İşlemleri (Navbar Arkaplanı ve Yukarı Çık Butonu)
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

// Yukarı Çık Butonuna Tıklama
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobil Menü Açma/Kapatma İşlemi
mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Sayaç İşlemleri
const targetDate = new Date("May 8, 2026 18:00:00").getTime();
function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;
    if (distance > 0) {
        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);
        document.getElementById("days").innerText = d < 10 ? "0" + d : d;
        document.getElementById("hours").innerText = h < 10 ? "0" + h : h;
        document.getElementById("minutes").innerText = m < 10 ? "0" + m : m;
        document.getElementById("seconds").innerText = s < 10 ? "0" + s : s;
    } else {
        document.getElementById("timer").innerHTML = "<div style='color:#7ab55c; font-family:\"Press Start 2P\"; font-size: 1.2rem; text-shadow: 2px 2px 0 #000;'>GELİŞTİRME SÜRECİ BAŞLADI!</div>";
    }
}
setInterval(updateTimer, 1000);
updateTimer();

// S.S.S Akordiyon İşlemleri
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        answer.classList.toggle('active');
        question.classList.toggle('active');

        document.querySelectorAll('.faq-answer').forEach(otherAnswer => {
            if (otherAnswer !== answer) {
                otherAnswer.classList.remove('active');
                otherAnswer.previousElementSibling.classList.remove('active');
            }
        });
    });
});

// Sayfa İçi Yumuşak Kaydırma (Tıklanan Menü Linkinden Sonra Menüyü Kapatır)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Menüyü Kapat
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
            // Kaydır
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
// --- LIGHTBOX (GALERİ BÜYÜTME) İŞLEMLERİ ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');
const prevLightbox = document.querySelector('.prev-lightbox');
const nextLightbox = document.querySelector('.next-lightbox');
const galleryImages = document.querySelectorAll('.gallery-img');

let currentImageIndex = 0;

// İlgili index'teki resmi gösterir
function showImage(index) {
    if (index >= galleryImages.length) currentImageIndex = 0;
    else if (index < 0) currentImageIndex = galleryImages.length - 1;
    else currentImageIndex = index;

    lightboxImg.src = galleryImages[currentImageIndex].src;
}

// Tüm galeri resimlerine tıklama özelliği ekle
galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
        lightbox.classList.add('active');
        showImage(index);
    });
});

// Kapatma Tuşu
closeLightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

// Arkaplana tıklayınca da kapansın
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
});

// İleri - Geri Ok Tuşları
prevLightbox.addEventListener('click', () => showImage(currentImageIndex - 1));
nextLightbox.addEventListener('click', () => showImage(currentImageIndex + 1));

// KLAVYE KONTROLLERİ (Sağ/Sol Okları ve ESC)
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'ArrowLeft') showImage(currentImageIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentImageIndex + 1);
    if (e.key === 'Escape') lightbox.classList.remove('active');
});