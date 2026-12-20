//hari ke 5 Percabangan for, while, do while

//Tabel Perkalian 1 sampai 10 (Nested Loop)
for (let i = 1; i <= 10; i++) {
    console.log(`--- Perkalian ${i} ---`);

    for (let j = 1; j <= 10; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }
}


//Tantangan Logika FizzBuzz (1 sampai 50)

for (let i = 1; i <= 50; i++){
    if (i % 3 == 0 && i % 5 == 0)
        console.log("Fizz Buzz")
    else if (i % 3 == 0 )
        console.log("Fizz")
    else if (i % 5 == 0)
        console.log("Buzz")
    
    else{
        console.log(i)
    }
}

//Filter Angka & Batas Berhenti (continue & break)

let angka = 0

while (angka <=30){
      angka++;
    if (angka % 4 == 0 )
        continue;
    else if (angka == 25)
        break;
    else{
        console.log(angka)
    }
}