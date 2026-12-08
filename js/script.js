// ======================================
// DATA ARTIKEL
// ======================================

const articles = {

    1: {
        category: "Teknologi",

        title: "Peran AI dalam Mengubah Dunia Pendidikan",

        date: "12 November 2026",

        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",

        content: `
            <p>
                Perkembangan kecerdasan buatan atau Artificial
                Intelligence (AI) semakin memberikan perubahan
                dalam berbagai bidang, termasuk dunia pendidikan.
            </p>

            <p>
                Teknologi AI dapat membantu siswa mendapatkan
                informasi dengan lebih cepat serta membantu guru
                dalam membuat berbagai materi pembelajaran.
            </p>

            <h2>Manfaat AI untuk Pendidikan</h2>

            <p>
                Salah satu manfaat AI adalah membantu proses
                pembelajaran menjadi lebih personal. Siswa dapat
                memperoleh materi yang sesuai dengan kebutuhan
                dan kemampuan mereka.
            </p>

            <p>
                Selain itu, AI juga dapat membantu guru dalam
                mengembangkan metode pembelajaran yang lebih
                menarik dan interaktif.
            </p>

            <h2>Masa Depan Pendidikan</h2>

            <p>
                Dengan penggunaan yang tepat dan bertanggung
                jawab, AI dapat menjadi salah satu teknologi
                yang membantu meningkatkan kualitas pendidikan.
            </p>
        `
    },


    2: {
        category: "Pendidikan",

        title: "Cara Belajar Efektif di Era Digital",

        date: "11 November 2026",

        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",

        content: `
            <p>
                Teknologi digital memberikan banyak kemudahan
                bagi pelajar dalam mendapatkan informasi dan
                sumber belajar.
            </p>

            <p>
                Namun, penggunaan teknologi harus dilakukan
                dengan cara yang tepat agar proses belajar
                tetap efektif.
            </p>

            <h2>Buat Jadwal Belajar</h2>

            <p>
                Membuat jadwal belajar dapat membantu siswa
                mengatur waktu dan menghindari kebiasaan
                menunda pekerjaan.
            </p>

            <h2>Gunakan Sumber Terpercaya</h2>

            <p>
                Internet memiliki banyak informasi. Karena itu,
                pelajar perlu memilih sumber yang terpercaya
                ketika mencari materi pembelajaran.
            </p>
        `
    },


    3: {
        category: "Olahraga",

        title: "Generasi Muda Semakin Aktif Berolahraga",

        date: "10 November 2026",

        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",

        content: `
            <p>
                Olahraga menjadi salah satu kegiatan penting
                untuk menjaga kesehatan tubuh.
            </p>

            <p>
                Berbagai jenis olahraga seperti sepak bola,
                futsal, bulu tangkis, dan lari semakin banyak
                diminati oleh generasi muda.
            </p>

            <h2>Manfaat Olahraga</h2>

            <p>
                Aktivitas fisik secara rutin dapat membantu
                menjaga kebugaran tubuh dan meningkatkan
                produktivitas dalam menjalankan aktivitas
                sehari-hari.
            </p>
        `
    },


    4: {
        category: "Lingkungan",

        title: "Pentingnya Menjaga Lingkungan",

        date: "9 November 2026",

        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",

        content: `
            <p>
                Lingkungan merupakan bagian penting dari
                kehidupan manusia. Kondisi lingkungan yang
                baik dapat memberikan kehidupan yang lebih
                nyaman dan sehat.
            </p>

            <h2>Mulai dari Kebiasaan Kecil</h2>

            <p>
                Menjaga kebersihan dapat dimulai dengan
                membuang sampah pada tempatnya, mengurangi
                penggunaan plastik, serta menghemat energi.
            </p>

            <p>
                Kebiasaan kecil yang dilakukan secara konsisten
                dapat memberikan dampak positif bagi lingkungan.
            </p>
        `
    },


    5: {
        category: "Teknologi",

        title: "Perkembangan Teknologi Masa Depan",

        date: "8 November 2026",

        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",

        content: `
            <p>
                Perkembangan teknologi terus mengalami
                perubahan yang sangat cepat.
            </p>

            <p>
                Berbagai inovasi baru hadir untuk membantu
                manusia dalam menjalankan aktivitas sehari-hari.
            </p>

            <h2>Teknologi yang Berkembang</h2>

            <p>
                Kecerdasan buatan, Internet of Things,
                robotika, dan teknologi digital menjadi
                beberapa bidang yang diprediksi terus
                berkembang pada masa mendatang.
            </p>

            <p>
                Generasi muda perlu memahami perkembangan
                teknologi agar dapat memanfaatkannya secara
                positif.
            </p>
        `
    }

};


// ======================================
// MENU MOBILE
// ======================================

function toggleMenu() {

    const menu = document.getElementById("navMenu");

    if (menu) {
        menu.classList.toggle("show");
    }

}


// ======================================
// FILTER KATEGORI
// ======================================

function filterNews(category) {

    const cards =
        document.querySelectorAll(".news-card");

    let found = false;

    cards.forEach(card => {

        const cardCategory =
            card.dataset.category;

        if (
            category === "Semua" ||
            cardCategory === category
        ) {

            card.style.display = "block";

            found = true;

        } else {

            card.style.display = "none";

        }

    });


    const noResult =
        document.getElementById("noResult");

    if (noResult) {

        noResult.style.display =
            found ? "none" : "block";

    }

}


// ======================================
// PENCARIAN BERITA
// ======================================

function searchNews() {

    const input =
        document.getElementById("searchInput");

    if (!input) return;

    const keyword =
        input.value.toLowerCase().trim();

    const cards =
        document.querySelectorAll(".news-card");

    let found = false;

    cards.forEach(card => {

        const text =
            card.innerText.toLowerCase();

        if (text.includes(keyword)) {

            card.style.display = "block";

            found = true;

        } else {

            card.style.display = "none";

        }

    });


    const noResult =
        document.getElementById("noResult");

    if (noResult) {

        noResult.style.display =
            found ? "none" : "block";

    }

}


// ======================================
// DETAIL ARTIKEL
// ======================================

function loadArticle() {

    const articleContent =
        document.getElementById("articleContent");

    if (!articleContent) return;


    const params =
        new URLSearchParams(window.location.search);

    const id =
        params.get("id") || "1";

    const article =
        articles[id];


    if (!article) {

        articleContent.innerHTML = `
            <div class="article-container">

                <h1>
                    Artikel tidak ditemukan
                </h1>

                <p>
                    Maaf, berita yang kamu cari
                    tidak tersedia.
                </p>

                <br>

                <a href="index.html"
                   class="read-more">

                    Kembali ke Beranda

                </a>

            </div>
        `;

        return;
    }


    let categoryClass =
        article.category.toLowerCase();


    articleContent.innerHTML = `

        <div class="article-container">

            <span class="category ${categoryClass}">
                ${article.category}
            </span>

            <h1>
                ${article.title}
            </h1>

            <div class="article-meta">

                📅 ${article.date}
                &nbsp; • &nbsp;
                ✍️ Redaksi BeritaKita

            </div>

            <img
                src="${article.image}"
                alt="${article.title}"
            >

            <div class="article-text">

                ${article.content}

            </div>

            <br>

            <a href="index.html"
               class="read-more">

                ← Kembali ke Beranda

            </a>

        </div>

    `;

}


// Jalankan saat halaman dibuka
document.addEventListener(
    "DOMContentLoaded",
    loadArticle
);