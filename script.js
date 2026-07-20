const soal = [
{
    pertanyaan: "game kesukaan sapiah apa?",
    jawaban: "stikmen"
},
{
    pertanyaan: "warna kesukaan sapia ....atau....",
    jawaban: "pink atau biru "
},
{
    pertanyaan: "sekolahnya sapia namanya apa ",
    jawaban: "sdn pegangsaan dua 06"
},
{
    pertanyaan: "lagu kesukaan sapia apa ",
    jawaban: "nadin"
},
{
    pertanyaan: "sapia suka pelajaran apa ",
    jawaban: "bahasa indoesia"
},
{
    pertanyaan: "sapia suka makanan apa ",
    jawaban: "mie ramen karbonara kids"
},
{
    pertanyaan: "minuman sapia suka apa ....atau....",
    jawaban: "matcha atau lemon tea "
},
{
    pertanyaan: "siapa nama pasangannya sapia eakkk",
    jawaban: "bintang"
},
{
    pertanyaan: "sapia suka pakai selis atau motor",
    jawaban: "motor"
},
{
    pertanyaan: "nomor ulang tahun sapia apa",
    jawaban: "9[sembilan]"
},
{
    pertanyaan: "tahun berapa sapia lahir",
    jawaban: "2014"
},
{
    pertanyaan: "bulan berapa sapia ulang tahun",
    jawaban: "agustus"
},
{
    pertanyaan: "sapia suka sayuran apa aja ....dan....",
    jawaban: "tomat dan sawi hijau"
},
{
    pertanyaan: "hewan apa yang di suka sapia....dan.... ",
    jawaban: "sugar glider dan kucing"
},
{
    pertanyaan: "sugar glider hewan kesukaan sapia bukan yes or no",
    jawaban: "yes"
}
];

let nomor = 0;
let skor = 0;

tampilSoal();

function tampilSoal() {
    document.getElementById("question").textContent =
        `Soal ${nomor + 1}: ${soal[nomor].pertanyaan}`;

    document.getElementById("answer").value = "";
    document.getElementById("hasil").textContent = "";
    document.getElementById("nextBtn").style.display = "none";
}

function cekJawaban() {
    const jawabanUser = document.getElementById("answer").value
        .trim()
        .toLowerCase();

    const jawabanBenar = soal[nomor].jawaban
        .trim()
        .toLowerCase();

    if (jawabanUser === jawabanBenar) {
        skor++;
        document.getElementById("hasil").textContent = "✅ Jawaban Benar!";
        document.getElementById("hasil").style.color = "green";
    } else {
        document.getElementById("hasil").textContent =
            "❌ Jawaban Salah.\nJawaban yang benar: " + soal[nomor].jawaban;
        document.getElementById("hasil").style.color = "red";
    }

    document.getElementById("nextBtn").style.display = "inline-block";
}

function soalBerikut() {
    nomor++;

    if (nomor < soal.length) {
        tampilSoal();
    } else {
        document.getElementById("quiz-box").style.display = "none";
        document.getElementById("selesai").style.display = "block";
        document.getElementById("score").textContent =
            `${skor} / ${soal.length}`;
    }
}
tampilSoal();