//hari ke 4 Percabangan

// A. penilaian matakuliah

const namaMahasiswa = "Bayu";
const nilai = 70;

if (nilai < 0 || nilai > 100){
    console.log("Masukan nilai dengan rentang 0 - 100");
}else if (nilai >= 85){
    console.log("Nama : ",namaMahasiswa , "Predikat A");
}else if (nilai >= 75){
    console.log("Nama : ",namaMahasiswa , "Predikat B");
}else if (nilai >= 60){
    console.log("Nama : ",namaMahasiswa , "Predikat C");
}else if (nilai >= 50){
    console.log("Nama : ",namaMahasiswa , "Predikat D");
}else {
    console.log("Nama : ",namaMahasiswa , "Predikat E");
}

//B. Kalkulator index massa tubuh

const BeratKg = 61;
const tinggiCm = 180;

const tinggiM = tinggiCm / 100;
const bmi = BeratKg /(tinggiM ** 2);

if (bmi < 18.5){
    console.log("Berat badan kurang");
}else if (bmi < 25){
    console.log("Berat badan normal");
}else if (bmi < 30){
    console.log("Berat badan berlebih");
}else {
    console.log("Obesitas")
}

console.log(BeratKg);
console.log(tinggiM);
console.log(bmi.toFixed(1));