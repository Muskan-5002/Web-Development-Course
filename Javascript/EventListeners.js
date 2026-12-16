// let p = document.querySelector("p");

// p.addEventListener("click", function() {
//     console.log("You clicked the paragraph!");
// }); 

// let box = document.querySelector(".box");
// box.addEventListener("mouseenter", function() {
//     console.log("mouse inside box");
// })  

// this keyword in event listeners refers to the element that is being clicked or hovered over. It is a reference to the element that the event listener is attached to.
// let btn = document.querySelector("button");
// let p = document.querySelector("p");
// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");

// function changeColor() {
//     console.dir(this.innerText);
//     this.style.backgroundColor = "blue";
// }

// btn.addEventListener("click", changeColor);

// p.addEventListener("click", changeColor);

// h1.addEventListener("click", changeColor);

// h3.addEventListener("click", changeColor);

// Keyboard events are events that are triggered by the user pressing a key on the keyboard. The most common keyboard events are "keydown", "keyup", and "keypress". The "keydown" event is triggered when the user presses a key down, the "keyup" event is triggered when the user releases a key, and the "keypress" event is triggered when the user presses a key that produces a character value.  
// let btn = document.querySelector("button");

// btn.addEventListener("dblclick", function(event) {
//     console.log(event);
//     console.log("button clicked");
// });

let inp = document.querySelector("input");

inp.addEventListener("keydown", function (event) {
    // console.log("Key = " + event.key);
    console.log("Code = " + event.code); // ArrowUp(U), ArrowDown(D), ArrowLeft(L), ArrowRight(R)
    // console.log("key was pressed");
    if (event.code === "KeyU") {
        console.log("character moves forward");
    }else if (event.code === "KeyD") {
        console.log("character moves backward");
    }else if (event.code === "KeyL") {
        console.log("character moves left");
    }else if (event.code === "KeyR") {
        console.log("character moves right");
    }
});


// inp.addEventListener("keyup", function() {
//     console.log("key was released");
// });
