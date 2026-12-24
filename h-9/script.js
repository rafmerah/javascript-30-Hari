
// Hari 9 - Arrow Function, Scope, dan Hoisting



// Bagian A - Refactor ke Arrow Function

const celsiusToFahrenheit = (celsius) => (celsius * 9) / 5 + 32;
const celsiusToKelvin = (celsius) => celsius + 273.15;
const celsiusToReamur = (celsius) => (celsius * 4) / 5;

const cekKategoriSuhu = (celsius) => {
  if (celsius < 20) {
    return "dingin";
  } else if (celsius <= 28) {
    return "sejuk";
  } else {
    return "panas";
  }
};

const cetakLaporanSuhu = (namaKota = "Semarang", suhuCelsius = 30) => {
  const fahrenheit = celsiusToFahrenheit(suhuCelsius);
  const kelvin = celsiusToKelvin(suhuCelsius);
  const reamur = celsiusToReamur(suhuCelsius);
  const kategori = cekKategoriSuhu(suhuCelsius);

  return `
Kota                  : ${namaKota}
Suhu Awal             : ${suhuCelsius}°C (${kategori})
------------------------------------
Celsius to Fahrenheit : ${fahrenheit.toFixed(2)} °F
Celsius to Kelvin     : ${kelvin.toFixed(2)} K
Celsius to Reamur     : ${reamur.toFixed(2)} °R
`;
};

// Tantangan plus - implicit return object
const ringkasSuhu = (kota, celsius) => ({
  kota: kota,
  celsius: celsius,
  fahrenheit: celsiusToFahrenheit(celsius),
  kategori: cekKategoriSuhu(celsius),
});

// Bagian B - Eksperimen Scope

const modeAplikasi = "Produksi"; // Global

function ujiScope() {
  const aplikasi = "Roblox"; // Function scope

  if (true) {
    const megaByte = 200; // Block scope
    console.log(modeAplikasi, aplikasi, megaByte);
  }

  // console.log(megaByte);
  // Uncaught ReferenceError: megaByte is not defined at ujiScope
}

ujiScope();

// console.log(aplikasi);
// Uncaught ReferenceError: aplikasi is not defined

// Pengujian

console.log(cetakLaporanSuhu()); // default parameter
console.log(cetakLaporanSuhu("Bandung", 22)); // argumen berbeda
console.log(ringkasSuhu("Dieng", 14));