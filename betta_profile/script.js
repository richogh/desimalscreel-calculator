
/* =================================
   DAFTAR FOTO
================================= */

// Masukkan nama file foto sesuai folder.

const produkImages = [
    "Bibit Nila Bangkok.png",
    "Bibit Lele Sangkuriang.png",
    "Bibit Gurame Soang.png",
    "Bibit Patin.png",
    "Bibit Bawal.png",
    "Ikan Terapi Kaki.png"
];

const kolamImages = [
    "Kolam Ikan Semen.jpg",
    "Kolam Ikan Terpal.jpg",
    "Pengiriman Roda Tiga.jpg",
    "Pengiriman Motor.jpg",
    "Packing Nila & Lele.jpg",
    "Packing Gurame & Nila.jpg",
    "Packing Lele.jpg",
    "Packing Ikan Terapi.jpg",
];





/* =================================
   FUNGSI MENAMPILKAN GALERI
================================= */

function renderGallery(images, folder, elementId) {

    const gallery = document.getElementById(elementId);

    if (images.length === 0) {
        gallery.innerHTML = `
            <p class="empty-message">
                Belum ada foto yang ditambahkan.
            </p>
        `;
        return;
    }

    gallery.innerHTML = images.map(filename => {

        // Menghilangkan ekstensi file
        const name = filename.replace(/\.[^/.]+$/, "");

        // Membuat alamat foto
        const imagePath = `Content/${folder}/${filename}`;

        return `
            <article class="gallery-item">
                <img
                    src="${imagePath}"
                    alt="${name}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

                <h3>${name}</h3>
            </article>
        `;

    }).join("");
}


/* =================================
   TAMPILKAN PRODUK
================================= */

renderGallery(
    produkImages,
    "Produk",
    "produk-gallery"
);


/* =================================
   TAMPILKAN KOLAM & PENGIRIMAN
================================= */

renderGallery(
    kolamImages,
    "Kolam dan Pengiriman",
    "kolam-gallery"
);


/* =================================
   NAVIGASI AKTIF
================================= */

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {
                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    `#${entry.target.id}`
                ) {
                    link.classList.add("active");
                }
            });

        }

    });

}, {
    threshold: 0.3
});

sections.forEach(section => {
    observer.observe(section);
});


/* =================================
   TAHUN FOOTER
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
