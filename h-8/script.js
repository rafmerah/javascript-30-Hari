// hari ke 8 function

function Declaration(Celcius) {
  const celsiusToFahrenheit = (Celcius * 9) / 5 + 32;
  const celsiusToKelvin = Celcius + 273.15;
  const celsiusToReamur = (Celcius * 4) / 5;

  return {
    fahrenheit: celsiusToFahrenheit,
    kelvin: celsiusToKelvin,
    reamur: celsiusToReamur,
  };
}

const cetakLaporanSuhu = function (namaKota = "Semarang", suhuCelsius = 30) {
  const hasil = Declaration(suhuCelsius);

  return `Kota : ${namaKota}
Suhu : ${suhuCelsius}°C
Celsius to Kelvin : ${hasil.kelvin} K
Celsius to Fahrenheit : ${hasil.fahrenheit}°F
Celsius to Reamur : ${hasil.reamur}°R
`;
};


console.log(cetakLaporanSuhu());                
console.log(cetakLaporanSuhu("Jakarta"));        
console.log(cetakLaporanSuhu("Bandung", 22));    
console.log(cetakLaporanSuhu('Dieng', 14))