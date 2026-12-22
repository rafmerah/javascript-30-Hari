//hari - 7

const namaPemesan = prompt("Masukan nama anda : ");
if (namaPemesan === null || namaPemesan.trim() === "") {
  alert("Nama tidak boleh kosong");
} else {
  const subTotal = prompt("Masukan Tagihan awal : ");
  const total = Number(subTotal);

  if (
    subTotal === null ||
    subTotal.trim() === "" ||
    Number.isNaN(total) ||
    total <= 0
  ) {
    alert("Total tidak boleh 0");
  } else {
    const member = confirm("Apakah anda member??");

    const inputPajak = prompt("Masukan persentase pajak & layanan (0 - 50) : ");
    const persenPajak = Number(inputPajak);

    if (
      inputPajak === null ||
      inputPajak.trim() === "" ||
      Number.isNaN(persenPajak) ||
      persenPajak < 0 ||
      persenPajak > 50
    ) {
      alert("Persentase pajak harus berupa angka 0 sampai 50");
    } else {
      const inputOrang = prompt("Masukan jumlah orang patungan : ");
      const jumlahOrang = Number(inputOrang);
      if (
        inputOrang === null ||
        inputOrang.trim() === "" ||
        !Number.isInteger(jumlahOrang) ||
        jumlahOrang < 1
      ) {
        alert("Jumlah orang harus bilangan bulat minimal 1");
      } else {
        let diskon;
        if (member) {
          if (total >= 200000) {
            diskon = 0.15;
          } else {
            diskon = 0.1;
          }
        } else {
          if (total >= 300000) {
            diskon = 0.1;
          } else {
            diskon = 0;
          }
        }

          const nominalDiskon = total * diskon;
          const setelahDiskon = total - nominalDiskon;
          const nominalPajak = setelahDiskon * (persenPajak / 100);
          const grandTotal = setelahDiskon + nominalPajak;
          const bayarPerOrang = Math.round(grandTotal / jumlahOrang);

          const statusMember = member ? "Member" : "Reguler";
          const ringkasan = `Pemesan: ${namaPemesan.trim()}
Status: ${statusMember}
Subtotal: ${total}
Diskon (${diskon * 100}%): ${nominalDiskon}
Setelah diskon: ${setelahDiskon}
Pajak & layanan (${persenPajak}%): ${nominalPajak}
Grand total: ${grandTotal}
Jumlah orang: ${jumlahOrang}
Bayar per orang: ${bayarPerOrang}`;

          alert(ringkasan);
          console.log(ringkasan);
      }
    }
  }
}
