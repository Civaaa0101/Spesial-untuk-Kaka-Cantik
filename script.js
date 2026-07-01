//-------------------------------------
// EFEK MENGETIK HACKER
//-------------------------------------

let text = `
> Initializing Birthday Program...

> Loading Happiness...

> Loading Memories...

> Loading Friendship...

> SUCCESS!

Selamat Ulang Tahun Yulisa ❤️

Semoga sehat selalu,
panjang umur,
dan semua impianmu tercapai.

Terima kasih sudah menjadi
teman terbaikku.
`;

let i = 0;

function ketik() {

    if (i < text.length) {

        document
            .getElementById("typing")
            .innerHTML += text.charAt(i);

        i++;

        setTimeout(ketik, 50);

    }

}

ketik();


//-------------------------------------
// HATI BERGERAK
//-------------------------------------

setInterval(() => {

    let heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left =
        Math.random() * window.innerWidth + "px";

    heart.style.top = "-50px";

    heart.style.fontSize =
        (20 + Math.random() * 30) + "px";

    document.body.appendChild(heart);

    let y = 0;

    let fall = setInterval(() => {

        y += 5;

        heart.style.top = y + "px";

        if (y > window.innerHeight) {

            clearInterval(fall);

            heart.remove();

        }

    }, 30);

}, 300);


//-------------------------------------
// TOMBOL HADIAH
//-------------------------------------

function bukaHadiah() {

    let hadiah = document.getElementById("hadiah");

    let angka = Math.floor(Math.random() * 3);

    if (angka == 0) {

        hadiah.innerHTML =
            "🎂 Hadiahmu: 1000 Pelukan Virtual ❤️";

    }

    else if (angka == 1) {

        hadiah.innerHTML =
            "🌟 Hadiahmu: Semua impianmu terkabul!";

    }

    else {

        hadiah.innerHTML =
            "🎉 Hadiah Rahasia: Pertemanan sampai ke surga yaaa❤️";

    }

}