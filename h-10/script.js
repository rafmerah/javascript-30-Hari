// Hari 10 - Array Dasar dan Manipulasi Elemen

const antreanLoket = ["Rafa", "Bayu", "Siti", "Dimas"];
console.log(antreanLoket.length);

antreanLoket.push("Eka", "Fajar");
console.log(antreanLoket);

// memasukan putri ke depan
antreanLoket.unshift("Putri");
console.log(antreanLoket);

console.log("Memanggil antrean terdepan : ", antreanLoket.shift());
console.log(antreanLoket.indexOf("Siti"));

//Siti batal
const batal = antreanLoket.splice(2, 1);
console.log("Yang membatalkan antrian : ", batal);
console.log("Setelah siti dihapus : ", antreanLoket);

//Fajar keluar
antreanLoket.pop();
console.log(antreanLoket);

// Antrian 2 terdepan
const antrian = antreanLoket.slice(0, 2);
console.log("Antrean 2 terdepan :", antrian);


const cekStatusAntrean = (daftar, nama) => {
    if (daftar.includes(nama)) {
        return `${nama} terdaftar di antrean posisi ke-${daftar.indexOf(nama) + 1}.`;
    } else {
        return `${nama} tidak ditemukan di antrean.`;
    }
};

// const Tunggu = ["Budi", "Sari", "Andi"];

// console.log(cekStatusAntrean(Tunggu, "Sari")); 
// console.log(cekStatusAntrean(Tunggu, "Rina"));


// const antreanLoket = ["Rafa", "Bayu", "Siti", "Dimas"];
// console.log("Antrean awal:", antreanLoket, `(${antreanLoket.length} orang)`);

// // Tahap 1: Dua mahasiswa baru masuk dari belakang
// antreanLoket.push("Eka", "Fajar");
// console.log("Setelah Eka & Fajar datang:", antreanLoket);

// // Tahap 2: Petugas memanggil 1 mahasiswa paling depan
// const dipanggil = antreanLoket.shift();
// console.log("Memanggil nomor terdepan:", dipanggil);
// console.log("Sisa antrean:", antreanLoket);

// // Tahap 3: Putri masuk darurat di posisi paling depan
// antreanLoket.unshift("Putri");
// console.log("Setelah Putri masuk prioritas:", antreanLoket);

// // Tahap 4: Siti membatalkan antrean (cari indeks secara dinamis!)
// const indeksSiti = antreanLoket.indexOf("Siti");
// if (indeksSiti !== -1) {
//   const batal = antreanLoket.splice(indeksSiti, 1);
//   console.log("Yang membatalkan antrean:", batal);
// }
// console.log("Setelah Siti dihapus:", antreanLoket);

// // Tahap 5: Mahasiswa paling belakang (Fajar) pulang duluan
// const keluarBelakang = antreanLoket.pop();
// console.log("Keluar dari belakang:", keluarBelakang);
// console.log("Sisa antrean saat ini:", antreanLoket);

// // Tahap 6: Intip 2 kandidat panggilan berikutnya tanpa mengubah array asli
// const duaTerdepan = antreanLoket.slice(0, 2);
// console.log("2 Kandidat panggilan berikutnya:", duaTerdepan);
// console.log("Verifikasi antrean utama tetap utuh:", antreanLoket);

// // ==========================================
// // TANTANGAN NILAI PLUS: CEK STATUS ANTREAN
// // ==========================================
// const cekStatusAntrean = (daftar, nama) => {
//   if (daftar.includes(nama)) {
//     return `${nama} terdaftar di antrean posisi ke-${daftar.indexOf(nama) + 1}.`;
//   } else {
//     return `${nama} tidak ditemukan di antrean.`;
//   }
// };

// console.log(cekStatusAntrean(antreanLoket, "Dimas")); // Masih ada di antrean
// console.log(cekStatusAntrean(antreanLoket, "Siti"));