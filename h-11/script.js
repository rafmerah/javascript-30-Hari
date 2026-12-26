// Hari 11 - Method Array Modern

const nilaiMahasiswa = [78, 92, 55, 64, 88, 45, 73, 95, 60, 81];

nilaiMahasiswa.forEach((nilaiMahasiswa, indeks) => {
    console.log(`nomor urut ke-${indeks + 1} : ${nilaiMahasiswa}`);
});

const nilaiLulus = nilaiMahasiswa.filter((nilai) => nilai > 70);
console.log("Nilai mahasiswa Lulus :", nilaiLulus);
console.log(nilaiLulus.length)

const nilaiRemedial = nilaiMahasiswa.filter((nilaiMahasiswa) => nilaiMahasiswa < 70);
console.log("Nilai Remedial :", nilaiRemedial);
console.log(nilaiRemedial.length)

const labelLulus = nilaiLulus.map((nilai) => `Lulus - Nilai: ${nilai}`);
console.log(labelLulus);

const totalNilai = nilaiMahasiswa.reduce((total, nilai) => total + nilai, 0);
console.log("total nilai :",totalNilai);

const rataKelas = totalNilai / nilaiMahasiswa.length;
console.log("Nilai Rata-rata mahasiswa : ", rataKelas);

const urutTurun = [...nilaiMahasiswa].sort((a, b) => b - a);
console.log(urutTurun);

const urutNaik = [...nilaiMahasiswa].sort((a, b) => a - b);
console.log(urutNaik);

console.log(nilaiMahasiswa);

const tigaJuara = nilaiMahasiswa
  .filter((nilai) => nilai >= 70)
  .sort((a, b) => b - a)
  .slice(0, 3)
  .map((nilai, indeks) => `Juara ${indeks + 1}: ${nilai}`);

console.log("3 Nilai Tertinggi     :", tigaJuara);


