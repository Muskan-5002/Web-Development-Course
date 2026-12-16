// let smallImages = document.getElementsByClassName("oldImg");

// for(let i=0; i<smallImages.length; i++) {
//     smallImages[i].src = "spiderman_img.png";
//     console.log(`value of image no. ${i} is changed.`);
// }


//use for only one
// console.dir(document.querySelector("hi"));

// console.dir(document.querySelector("#description"));

// console.dir(document.querySelector(".oldImg"));

// console.dir(document.querySelector("div a"));


// // use for all
// console.dir(document.querySelectorAll("div a"));

let links = document.querySelectorAll(".box a");

for(let i=0; i<links.length; i++) {
    links[i].style.color = "purple";
}