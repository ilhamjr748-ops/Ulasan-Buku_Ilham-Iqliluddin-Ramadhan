// Data awal katalog buku (Array of Objects)
let daftarBuku = [
  {
    id: "BK-01",
    judul: "Filosofi Teras",
    penulis: "Henry Manampiring",
    kategori: "Pengembangan Diri",
    rating: 4.9,
    deskripsi: "Pengantar filsafat Stoikisme yang dikemas ringan dan relevan untuk mengatasi kecemasan di era modern.",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "BK-02",
    judul: "Laut Bercerita",
    penulis: "Leila S. Chudori",
    kategori: "Fiksi Sejarah",
    rating: 4.8,
    deskripsi: "Kisah persahabatan, keluarga, dan perjuangan aktivis mahasiswa pada masa kelam tahun 1998.",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "BK-03",
    judul: "Clean Code",
    penulis: "Robert C. Martin",
    kategori: "Teknologi & Pemrograman",
    rating: 4.7,
    deskripsi: "Panduan praktis menulis kode program yang rapi, mudah dibaca, dan mudah dipelihara oleh developer.",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "BK-04",
    judul: "Atomic Habits",
    penulis: "James Clear",
    kategori: "Pengembangan Diri",
    rating: 4.9,
    deskripsi: "Cara membangun kebiasaan baik dan menghilangkan kebiasaan buruk melalui perubahan kecil sebesar 1% setiap hari.",
    cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=400&q=80"
  }
];

// Data awal ulasan pembaca (disinkronkan dengan localStorage)
const STORAGE_KEY = "pustakaclay_ulasan_v1";
let daftarUlasan = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {
    id: "REV-101",
    nama: "Nadia Putri",
    email: "nadia.putri@mahasiswa.ac.id",
    telepon: "081298765432",
    judulBuku: "Filosofi Teras",
    rating: 5,
    tanggal: "2026-11-28",
    ulasan: "Sangat membantu memahami cara mengendalikan emosi dan fokus pada hal-hal yang ada di bawah kendali kita."
  },
  {
    id: "REV-102",
    nama: "Dimas Saputra",
    email: "dimas.dev@gmail.com",
    telepon: "085711223344",
    judulBuku: "Clean Code",
    rating: 5,
    tanggal: "2026-12-03",
    ulasan: "Wajib dibaca mahasiswa Sistem Informasi agar penamaan variabel dan fungsi di kode program lebih bersih."
  }
];

function simpanKeLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarUlasan));
}

function perbaruiStatistik() {
  document.getElementById("total-buku").textContent = daftarBuku.length;
  document.getElementById("total-ulasan").textContent = daftarUlasan.length;
}

// Render dropdown pilihan buku di formulir
function isiDropdownBuku() {
  const selectBuku = document.getElementById("pilihBuku");
  selectBuku.innerHTML = '<option value="">-- Pilih Buku --</option>';

  for (let i = 0; i < daftarBuku.length; i++) {
    const option = document.createElement("option");
    option.value = daftarBuku[i].judul;
    option.textContent = `${daftarBuku[i].judul} (${daftarBuku[i].penulis})`;
    selectBuku.appendChild(option);
  }
}

// Render Katalog Buku dengan perulangan & continue
function renderKatalogBuku() {
  const container = document.getElementById("daftar-buku");
  const keyword = document.getElementById("search-buku").value.toLowerCase().trim();
  const kategoriDipilih = document.getElementById("filter-kategori").value;

  container.innerHTML = "";
  let jumlahTampil = 0;

  for (let i = 0; i < daftarBuku.length; i++) {
    const buku = daftarBuku[i];

    // Penerapan continue untuk melewati buku yang tidak sesuai kategori
    if (kategoriDipilih !== "Semua" && buku.kategori !== kategoriDipilih) {
      continue;
    }

    // Penerapan continue untuk melewati buku yang tidak cocok dengan pencarian
    const cocokJudul = buku.judul.toLowerCase().includes(keyword);
    const cocokPenulis = buku.penulis.toLowerCase().includes(keyword);
    if (keyword !== "" && !cocokJudul && !cocokPenulis) {
      continue;
    }

    jumlahTampil++;

    const article = document.createElement("article");
    article.className = "book-card";
    article.innerHTML = `
      <div>
        <img src="${buku.cover}" alt="Sampul ${buku.judul}" class="book-cover" />
        <div class="book-meta">
          <span class="book-cat">${buku.kategori}</span>
          <span class="rating-pill">⭐ ${buku.rating}</span>
        </div>
        <h3>${buku.judul}</h3>
        <p class="book-author">Oleh ${buku.penulis}</p>
        <p class="book-desc-short">${buku.deskripsi}</p>
      </div>
      <button type="button" class="clay-btn btn-yellow btn-detail-buku" data-id="${buku.id}">
        Lihat Detail Buku
      </button>
    `;
    container.appendChild(article);
  }

  if (jumlahTampil === 0) {
    container.innerHTML = `<div class="clay-card" style="grid-column: 1/-1; text-align:center;">
      <p><strong>Buku tidak ditemukan.</strong> Silakan ubah kata kunci pencarian atau pilih kategori lain.</p>
    </div>`;
  }
}

// Render Daftar Ulasan Pembaca
function renderDaftarUlasan() {
  const $container = $("#container-ulasan");
  const filterRating = parseInt($("#filter-rating-ulasan").val(), 10);

  $container.empty();
  let jumlahUlasanTampil = 0;

  for (let i = 0; i < daftarUlasan.length; i++) {
    const item = daftarUlasan[i];

    // Penerapan continue untuk filter rating
    if (filterRating === 5 && item.rating !== 5) continue;
    if (filterRating === 4 && item.rating !== 4) continue;
    if (filterRating === 3 && item.rating > 3) continue;

    jumlahUlasanTampil++;
    const bintang = "⭐".repeat(item.rating);

    const cardHtml = `
      <article class="review-card" data-review-id="${item.id}">
        <div>
          <div class="review-top">
            <div>
              <div class="reviewer-name">${item.nama}</div>
              <div class="reviewer-contact">${item.email} • ${item.telepon}</div>
            </div>
            <span class="rating-pill">${bintang} (${item.rating}/5)</span>
          </div>
          <div style="margin-top: 10px;">
            <span class="review-book-title">📖 ${item.judulBuku}</span>
          </div>
          <p class="review-text">"${item.ulasan}"</p>
        </div>
        <div class="review-footer">
          <span>Dibaca: ${item.tanggal}</span>
          <button type="button" class="clay-btn btn-coral btn-sm btn-hapus-ulasan" data-id="${item.id}">
            Hapus
          </button>
        </div>
      </article>
    `;
    $container.append(cardHtml);
  }

  if (jumlahUlasanTampil === 0) {
    $container.append(`
      <div class="clay-card" style="grid-column: 1/-1; text-align:center;">
        <p>Belum ada ulasan pembaca untuk filter yang dipilih.</p>
      </div>
    `);
  }

  perbaruiStatistik();
}

// Validasi Form Input Ulasan
function validasiFormulir() {
  let valid = true;

  const nama = $("#namaPembaca").val().trim();
  const email = $("#emailPembaca").val().trim();
  const telepon = $("#teleponPembaca").val().trim();
  const buku = $("#pilihBuku").val();
  const rating = $("#ratingBuku").val();
  const tanggal = $("#tanggalBaca").val();
  const ulasan = $("#isiUlasan").val().trim();

  $(".error-msg").text("");

  if (nama.length < 3) {
    $("#err-nama").text("Nama pembaca wajib diisi minimal 3 karakter.");
    valid = false;
  }

  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!polaEmail.test(email)) {
    $("#err-email").text("Format email tidak valid (contoh: nama@domain.com).");
    valid = false;
  }

  const polaTelepon = /^[0-9]{10,13}$/;
  if (!polaTelepon.test(telepon)) {
    $("#err-telepon").text("Nomor telepon wajib berupa 10-13 digit angka.");
    valid = false;
  }

  if (buku === "") {
    $("#err-buku").text("Silakan pilih judul buku yang diulas.");
    valid = false;
  }

  if (rating === "") {
    $("#err-rating").text("Silakan pilih skor penilaian (1-5).");
    valid = false;
  }

  if (tanggal === "") {
    $("#err-tanggal").text("Tanggal selesai membaca wajib diisi.");
    valid = false;
  }

  if (ulasan.length < 10) {
    $("#err-ulasan").text("Ulasan minimal terdiri dari 10 karakter.");
    valid = false;
  }

  return valid;
}

// Event Listener DOM & jQuery saat halaman siap
document.addEventListener("DOMContentLoaded", function () {
  isiDropdownBuku();
  renderKatalogBuku();
  renderDaftarUlasan();

  // Event listener DOM untuk pencarian & filter kategori
  document.getElementById("search-buku").addEventListener("keyup", renderKatalogBuku);
  document.getElementById("filter-kategori").addEventListener("change", renderKatalogBuku);

  // Event listener submit formulir dengan preventDefault()
  const form = document.getElementById("ulasanForm");
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const $notif = $("#form-notifikasi");
    if (!validasiFormulir()) {
      $notif
        .removeClass("status-success")
        .addClass("status-error")
        .text("⚠️ Gagal menyimpan ulasan. Periksa kembali kolom yang berwarna merah!")
        .fadeIn();
      return;
    }

    const ulasanBaru = {
      id: "REV-" + Date.now(),
      nama: $("#namaPembaca").val().trim(),
      email: $("#emailPembaca").val().trim(),
      telepon: $("#teleponPembaca").val().trim(),
      judulBuku: $("#pilihBuku").val(),
      rating: parseInt($("#ratingBuku").val(), 10),
      tanggal: $("#tanggalBaca").val(),
      ulasan: $("#isiUlasan").val().trim()
    };

    daftarUlasan.unshift(ulasanBaru);
    simpanKeLocalStorage();
    renderDaftarUlasan();

    form.reset();
    $notif
      .removeClass("status-error")
      .addClass("status-success")
      .text("✅ Terima kasih! Ulasan buku Anda berhasil ditambahkan.")
      .fadeIn();

    setTimeout(() => {
      $notif.fadeOut();
    }, 4000);
  });
});

// Interaksi jQuery
$(document).ready(function () {
  // Event .on() untuk tombol detail buku pada elemen dinamis + penerapan break
  $("#daftar-buku").on("click", ".btn-detail-buku", function () {
    const idDicari = $(this).data("id");
    let bukuDitemukan = null;

    for (let i = 0; i < daftarBuku.length; i++) {
      if (daftarBuku[i].id === idDicari) {
        bukuDitemukan = daftarBuku[i];
        break; // Berhenti mencari setelah ID buku ditemukan
      }
    }

    if (bukuDitemukan) {
      $("#detail-id").text(bukuDitemukan.id);
      $("#detail-judul").text(bukuDitemukan.judul);
      $("#detail-penulis").text(bukuDitemukan.penulis);
      $("#detail-kategori").text(bukuDitemukan.kategori);
      $("#detail-rating").text("⭐ " + bukuDitemukan.rating + " / 5.0");
      $("#detail-deskripsi").text(bukuDitemukan.deskripsi);
      $("#detail-cover").attr("src", bukuDitemukan.cover);

      $("#panel-detail-buku").hide().slideDown(300);
      $("html, body").animate({
        scrollTop: $("#panel-detail-buku").offset().top - 110
      }, 400);
    }
  });

  // Event .click() untuk menutup panel detail buku
  $("#tutup-detail").click(function () {
    $("#panel-detail-buku").slideUp(250);
  });

  // Event .on() untuk menghapus ulasan dari array, localStorage, dan DOM
  $("#container-ulasan").on("click", ".btn-hapus-ulasan", function () {
    const idHapus = $(this).data("id");
    const $kartu = $(this).closest(".review-card");

    $kartu.fadeOut(250, function () {
      $(this).remove();
      daftarUlasan = daftarUlasan.filter((item) => item.id !== idHapus);
      simpanKeLocalStorage();
      renderDaftarUlasan();
    });
  });

  // Event .change() untuk filter ulasan berdasarkan rating
  $("#filter-rating-ulasan").change(function () {
    renderDaftarUlasan();
  });

  // Event .focus() pada input form untuk menghapus pesan error kolom aktif
  $(".clay-input").focus(function () {
    $(this).siblings(".error-msg").text("");
  });

  // Implementasi AJAX menggunakan $.ajax() untuk memuat data dari buku.json
  $("#btn-load-ajax").click(function () {
    const $btn = $(this);
    const $status = $("#ajax-status");

    $btn.prop("disabled", true).text("Memuat data JSON...");

    $.ajax({
      url: "buku.json",
      method: "GET",
      dataType: "json",
      success: function (response) {
        let bukuBaruDitambahkan = 0;

        for (let i = 0; i < response.length; i++) {
          const itemJson = response[i];
          const sudahAda = daftarBuku.some((b) => b.id === itemJson.id);
          if (!sudahAda) {
            daftarBuku.push(itemJson);
            bukuBaruDitambahkan++;
          }
        }

        isiDropdownBuku();
        renderKatalogBuku();
        perbaruiStatistik();

        $status
          .removeClass("status-error")
          .addClass("status-success")
          .html(`✅ AJAX Berhasil! Total ${response.length} data dari <code>buku.json</code> diproses (${bukuBaruDitambahkan} buku baru ditambahkan tanpa reload).`)
          .fadeIn();

        $btn.prop("disabled", false).text("Muat Katalog via AJAX (JSON)");
      },
      error: function () {
        $status
          .removeClass("status-success")
          .addClass("status-error")
          .html("⚠️ Gagal memuat <code>buku.json</code> via AJAX. Pastikan website dijalankan melalui Live Server / Localhost (HTTP), bukan dibuka langsung lewat file://.")
          .fadeIn();

        $btn.prop("disabled", false).text("Coba Muat Lagi (AJAX)");
      }
    });
  });
});
