//Latihan 3


const namaPembeli = "Bayu";
const namaBarang = "Sepeda";
const harga = 500000;
const jumlahBeli = 2;
const isMember = true;
const metodeBayar = "COD";
const diskon = 0.2;
const persenPpn = 0.11;

const subTotal = harga * jumlahBeli;
const nominalDiskon = subTotal * diskon;
const hargaDiskon = subTotal - nominalDiskon;
const hargaPpn = hargaDiskon * persenPpn;
const total = hargaDiskon + hargaPpn;

const gratisOngkir = hargaDiskon >= 100000 && metodeBayar !== "COD";
const voucher = isMember === true || total >= 2000000;
const pesananValid = harga > 0  && jumlahBeli > 0;
const bonusKemasan = jumlahBeli % 2 === 0;

const pesanan = `

nama = ${namaPembeli}
barang = ${namaBarang} (${jumlahBeli} pcs)
subTotal = Rp. ${subTotal}
member = ${isMember}
metodeBayar = ${metodeBayar}
diskon = ${nominalDiskon}
total = ${total}
gratis Ongkir = ${gratisOngkir}
voucher = ${voucher}
pesanan Valid = ${pesananValid}
bonus = ${bonusKemasan}
`

console.log(pesanan)