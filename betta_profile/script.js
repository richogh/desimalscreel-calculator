
/* =================================
   DAFTAR FOTO
================================= */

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
   DATA PRICELIST
================================= */

// Ubah nama produk, ukuran, dan harga di sini.

const pricelistData = [

    {
        nama: "Bibit Nila Merah Bangkok",
        gambar: "Bibit Nila Bangkok.png",

        daftarHarga: [
            { ukuran: "7-9", harga: "@700 (min.1rb @600)" },
            { ukuran: "9-12", harga: "@1000 (min.1rb @900)" },
            { ukuran: "13-15", harga: "@2000" },
            { ukuran: "*Min. 100 ekor bisa gratis kirim", harga: "" }
        ]
    },

    {
        nama: "Bibit Lele Sangkuriang",
        gambar: "Bibit Lele Sangkuriang.png",

        daftarHarga: [
            { ukuran: "6 cm", harga: "@400 (min.1rb @350)" },
            { ukuran: "7 cm", harga: "@450 (min.1rb @400)" },
            { ukuran: "8 cm", harga: "@500 (min.1rb @450)" },
            { ukuran: "*Min. 200 ekor bisa gratis kirim", harga: "" }
        ]
    },

    {
        nama: "Bibit Gurame Soang",
        gambar: "Bibit Gurame Soang.png",

        daftarHarga: [
            { ukuran: "Korek Box", harga: "@4rb (min.100 @3500)" },
            { ukuran: "*Min. 25 ekor bisa gratis kirim", harga: "" }
        ]
    },

    {
        nama: "Bibit Patin",
        gambar: "Bibit Patin.png",

        daftarHarga: [
            { ukuran: "5-6 cm", harga: "@1000" },
            { ukuran: "7-9 cm", harga: "@1500" },
            { ukuran: "*Min. 100 ekor bisa gratis kirim", harga: "" }
        ]
    },

    {
        nama: "Bibit Bawal",
        gambar: "Bibit Bawal.png",

        daftarHarga: [
            { ukuran: "9-12", harga: "@1500" },
            { ukuran: "*Min. 100 ekor bisa gratis kirim", harga: "" }
        ]
    },

    {
        nama: "Ikan Terapi Kaki",
        gambar: "Ikan Terapi Kaki.png",

        daftarHarga: [
            { ukuran: "Hitam", harga: "100rb isi 150 ekor" },
            { ukuran: "Kuning", harga: "100rb isi 100 ekor" },
            { ukuran: "*Beli 100rb bisa gratis kirim", harga: "" }
        ]
    }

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

        const name = filename.replace(/\.[^/.]+$/, "");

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
   FUNGSI MENAMPILKAN PRICELIST
================================= */

function renderPricelist() {

    const container = document.getElementById("pricelist-container");

    if (!container) return;

    container.innerHTML = pricelistData.map(produk => {

        const imagePath = `Content/Produk/${produk.gambar}`;

        return `
            <article class="pricelist-item">

                <h3>${produk.nama}</h3>

                <img
                    src="${imagePath}"
                    alt="${produk.nama}"
                    class="pricelist-image"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

                <div class="pricelist-details">

                    <h4>Daftar Ukuran & Harga</h4>

                    <div class="price-list">

                        ${produk.daftarHarga.map(item => `
                            <div class="price-row">
                                <span>${item.ukuran}</span>
                                <strong>${item.harga}</strong>
                            </div>
                        `).join("")}

                    </div>

                </div>

            </article>
        `;

    }).join("");

}


/* =================================
   TAMPILKAN PRICELIST
================================= */

renderPricelist();


/* =================================
   NAVIGASI AKTIF
================================= */

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 150) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);


/* =================================
   TAHUN FOOTER
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
