<<<<<<< HEAD
const container = document.getElementById("container");
container.classList.add("container");

const CDN = "https://cdn.jsdelivr.net/gh/NathanM-007/IconMatcher@main/Icons/";

const images = [
    CDN + "img1.png",
    CDN + "img2.png",
    CDN + "img3.png",
    CDN + "img4.png",
    CDN + "img5.png",
    CDN + "img6.png",
    CDN + "img7.png"
];



const Clicked = document.getElementById("Clicked");
let selected = [];
let score = 0;


for (let i = 0; i < 9; i++) {
    const img = document.createElement("img");
    img.classList.add("icon");

    //getting a random image to fill in 
    const random = Math.floor(Math.random() * icons.length);
    img.src = icons[random];

    container.appendChild(img);

    img.addEventListener("click", () => {

        if (img.classList.contains("selected")) return;

        img.classList.add("selected");
        selected.push(img.getAttribute("src"));

        //win counter
        if (selected.length === 3) {
            const counter = document.getElementById("counter");

            if (selected[0] === selected[1] && selected[1] === selected[2])
            {
                score++; 
                counter.textContent = score; 
            } 

            //reset reaching 3 
            selected = [];

            const allImgs = document.querySelectorAll(".icon");

            allImgs.forEach(image => {
                image.classList.remove("selected");

                const newImgs = Math.floor(Math.random() * icons.length);
                image.src = icons[newImgs];
            });
        }
    })
}

    //reset button
function Reset() {
    selected = [];
    const allImgs = document.querySelectorAll(".icon");
    allImgs.forEach(img => {
        //remove style
        img.classList.remove("selected");
        //get new images
        const newImgs = Math.floor(Math.random() * icons.length);
        img.src = icons[newImgs];
    });
}
=======
const container = document.getElementById("container");
container.classList.add("container");

const CDN = "https://cdn.jsdelivr.net/gh/NathanM-007/IconMatcher@main/Icons/";

const icons = [
    CDN + "like.png",
    CDN + "music.png",
    CDN + "sports.png",
    CDN + "headset.png",
    CDN + "notification.png",
    CDN + "personal.png",
    CDN + "search.png",
];

const Clicked = document.getElementById("Clicked");
let selected = [];
let score = 0;


for (let i = 0; i < 9; i++) {
    const img = document.createElement("img");
    img.classList.add("icon");

    //getting a random image to fill in 
    const random = Math.floor(Math.random() * icons.length);
    img.src = icons[random];

    container.appendChild(img);

    img.addEventListener("click", () => {

        if (img.classList.contains("selected")) return;

        img.classList.add("selected");
        selected.push(img.getAttribute("src"));

        //win counter
        if (selected.length === 3) {
            const counter = document.getElementById("counter");

            if (selected[0] === selected[1] && selected[1] === selected[2])
            {
                score++; 
                counter.textContent = score; 
            } 

            //reset reaching 3 
            selected = [];

            const allImgs = document.querySelectorAll(".icon");

            allImgs.forEach(image => {
                image.classList.remove("selected");

                const newImgs = Math.floor(Math.random() * icons.length);
                image.src = icons[newImgs];
            });
        }
    })
}

    //reset button
function Reset() {
    selected = [];
    const allImgs = document.querySelectorAll(".icon");
    allImgs.forEach(img => {
        //remove style
        img.classList.remove("selected");
        //get new images
        const newImgs = Math.floor(Math.random() * icons.length);
        img.src = icons[newImgs];
    });

}
>>>>>>> fefefc369fed83b899b023b5ca55ddbb4358fec6
