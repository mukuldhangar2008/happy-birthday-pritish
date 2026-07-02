const btn = document.getElementById("openGift");

btn.addEventListener("click", () => {

    document.querySelector(".intro").style.display = "none";

    document.getElementById("cake-screen").style.display = "flex";

});


/* PETALS */

const petalsContainer =
document.getElementById("petals-container");

for(let i = 0; i < 60; i++){

    let petal = document.createElement("div");

    petal.classList.add("petal");

    petal.innerHTML = "🌸";

    petal.style.left =
    Math.random() * 100 + "vw";

    petal.style.animationDuration =
    (5 + Math.random() * 8) + "s";

    petal.style.animationDelay =
    Math.random() * 5 + "s";

    petalsContainer.appendChild(petal);

}


/* SPARKLES */

const sparklesContainer =
document.getElementById("sparkles-container");

for(let i = 0; i < 100; i++){

    let sparkle =
    document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.style.left =
    Math.random() * 100 + "vw";

    sparkle.style.top =
    Math.random() * 100 + "vh";

    sparklesContainer.appendChild(sparkle);

}


/* BLOW CANDLE */

const blowBtn =
document.getElementById("blow-btn");
const flame =
document.getElementById("flame");

blowBtn.addEventListener("click",()=>{
    flame.classList.add("flame-out");
    blowBtn.style.display="none";

const cake =
document.getElementById(
"cake-screen"
);

cake.style.transition =
"opacity 2s ease";


setTimeout(()=>{

    cake.style.opacity = "0";

    setTimeout(()=>{

        cake.style.display="none";

        const wishScreen =
        document.getElementById(
        "confetti-screen"
        );

        wishScreen.style.display="flex";

        wishScreen.style.opacity="1";

        setTimeout(()=>{

            wishScreen.style.opacity="0";

            setTimeout(()=>{

                wishScreen.style.display="none";

                const giftScreen =
                document.getElementById(
                "gift-screen"
                );

                giftScreen.style.display=
                "flex";

                giftScreen.style.opacity=
                "1";

            },1500);

        },2000);

    },2000); // cake fade complete

},1000); // flame animation complete

});
/* GIFT 1 - FUNNY REEL */

const gift1 =
document.getElementById("gift1");

if(gift1){

    gift1.addEventListener("click", () => {

        document.getElementById(
        "funny-reel"
        ).style.display = "flex";

    });

}


/* GIFT 2 - EMOTIONAL REEL */

const gift2 =
document.getElementById("gift2");

if(gift2){

    gift2.addEventListener("click", () => {

        document.getElementById(
        "emotional-reel"
        ).style.display = "flex";

    });

}


/* GIFT 3 - MEMORIES */

const gift3 =
document.getElementById("gift3");

if(gift3){

    gift3.addEventListener("click", () => {

        document.getElementById(
        "gift-screen"
        ).style.display = "none";

        document.getElementById(
        "memory-screen"
        ).style.display = "block";

    });

}


/* CLOSE MODALS */

const closeButtons =
document.querySelectorAll(".close");

closeButtons.forEach(btn => {

    btn.addEventListener("click", () => {

        document.getElementById(
        "funny-reel"
        ).style.display = "none";

        document.getElementById(
        "emotional-reel"
        ).style.display = "none";

    });

});


/* LETTER */

const letterBtn =
document.getElementById(
"show-letter"
);

if(letterBtn){

    letterBtn.addEventListener(
    "click",
    () => {

        document.getElementById(
        "memory-screen"
        ).style.display = "none";

        document.getElementById(
        "letter-screen"
        ).style.display = "flex";
        const music =
document.getElementById(
"bg-music"
);

music.volume = 0.25;

music.play()
.then(() => console.log("MUSIC STARTED"))
.catch(err => console.log("ERROR:", err));


    });

}


/* FINAL SCREEN */

const finalBtn =
document.getElementById(
"final-btn"
);

if(finalBtn){

    finalBtn.addEventListener(
    "click",
    () => {

        document.getElementById(
        "letter-screen"
        ).style.display = "none";

        document.getElementById(
        "final-screen"
        ).style.display = "flex";
        startSlideshow();

    });

}

const closes =
document.querySelectorAll(".close");

closes.forEach(btn=>{

btn.addEventListener("click",()=>{

btn.closest(
".reel-modal"
).style.display="none";

});

});

const endPhotos = [

"assets/end1.jpeg",
"assets/end2.jpeg",
"assets/end3.jpeg",
"assets/end4.jpeg",
"assets/end5.jpeg",
"assets/end6.jpeg",
"assets/end7.jpeg",
"assets/end8.jpeg",
"assets/end9.jpeg",
"assets/end10.jpeg",
"assets/end11.jpeg",
"assets/end12.jpeg",
"assets/end13.jpeg",
"assets/end14.jpeg",
"assets/end15.jpeg",
"assets/end16.jpeg",
"assets/end17.jpeg",
"assets/end18.jpeg",
"assets/end19.jpeg",
"assets/end20.jpeg",
"assets/end21.jpeg",
"assets/end22.jpeg"

];

let currentPhoto = 0;

function startSlideshow(){

const bg =
document.getElementById(
"slideshow-bg"
);

if(!bg) return;

bg.style.backgroundImage =
`url('${endPhotos[0]}')`;

setInterval(()=>{

currentPhoto =
(currentPhoto + 1)
% endPhotos.length;

bg.style.backgroundImage =
`url('${endPhotos[currentPhoto]}')`;

},800);

}