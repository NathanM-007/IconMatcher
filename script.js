const container = document.getElementById("container");
container.classList.add("container");

const CDN = "https://cdn.jsdelivr.net/gh/NathanM-007/IconMatcher@main/Icons/";

const images = [
    CDN + "img1.png?v=2",
    CDN + "img2.png?v=2",
    CDN + "img3.png?v=2",
    CDN + "img4.png?v=2",
    CDN + "img5.png?v=2",
    CDN + "img6.png?v=2",
    CDN + "img7.png?v=2"
];

//const images = [
//    "Icons/img1.png",
//    "Icons/img2.png",
//    "Icons/img3.png",
//    "Icons/img4.png",
//    "Icons/img5.png",
//    "Icons/img6.png",
//    "Icons/img7.png",
//];


const Clicked = document.getElementById("Clicked");
let selected = [];
let score = 0;



    //  Filling in images
for (let i = 0; i < 9; i++) {
    const img = document.createElement("img");
    img.classList.add("icon");

    //random image
    const random = Math.floor(Math.random() * images.length);
    img.src = images[random];

    container.appendChild(img);

    img.addEventListener("click", () => {

        if (img.classList.contains("selected")) return;

        img.classList.add("selected");
        selected.push(img.getAttribute("src"));


        //Scoring
        if (selected.length === 3) {
            const counter = document.getElementById("counter");
            //win condition +1 to score
                //all images match
            if (selected[0] === selected[1] && selected[1] === selected[2])
            {
                score++; 
                counter.textContent = score; 
            } 

                //lose condition(1) -1 to score
                    //selected non matching images
            else {
                score--;
                counter.textContent = score;
            } 

            //reset reaching 3 
            selected = [];

            const allImgs = document.querySelectorAll(".icon");

            allImgs.forEach(image => {
                image.classList.remove("selected");

                const newImgs = Math.floor(Math.random() * images.length);
                image.src = images[newImgs];

                // restart pop animation
                image.style.animation = "none";
                image.offsetHeight;
                image.style.animation = "";
            });
        }
    })
}

    //reset button
function Reset() {

    //lose condition(2) -1 to score
        //selected at least 1 image and clicked the reset button
    if (selected.length > 0) {
        score--;
        document.getElementById("counter").textContent = score;
    }

    resetClick = true;
    selected = [];

    const allImgs = document.querySelectorAll(".icon");

    allImgs.forEach(img => {
        img.classList.remove("selected");

        const newImgs = Math.floor(Math.random() * images.length);
        img.src = images[newImgs];

        // restart animation
        img.style.animation = "none";
        img.offsetHeight;
        img.style.animation = "";
    });
}


        /*Circles*/

const big = document.querySelector(".big");
const small = document.querySelector(".small");

let mouseX = 0;
let mouseY = 0;

let bigX = 0;
let bigY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    small.style.left = mouseX + "px";
    small.style.top = mouseY + "px";
});

function animate() {
    bigX += (mouseX - bigX) * 0.15;
    bigY += (mouseY - bigY) * 0.15;

    big.style.left = bigX + "px";
    big.style.top = bigY + "px";

    requestAnimationFrame(animate);
}

animate();