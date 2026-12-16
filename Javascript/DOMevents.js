// let btn = document.querySelector("button");

// for(btn of btns) {
//     btn.onclick = sayHello;
//     btn.onmouseenter = function() {
//         console.log("you entered the button");
//     }
//         console.dir(btn);
// }

// function sayHello() {
//     alert("Hello!");
// }


let btn = document.querySelector("button");

for(btn of btns) {
    // btn.onclick = sayHello;
    // btn.onclick = sayName;
    btn.addEventListener("dblclick", function() {
        console.log("you double clicked me");
    });
}

function sayHello() {
    alert("Hello!");
}

function sayName() {
    alert("Muskan Jaiswal");
}