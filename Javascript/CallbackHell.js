h1 = document.querySelector("h1");

function changeColor(color, delay, nextColorChange) {
    setTimeout(()=> {
        h1.style.color = color;
        if (nextColorChange) nextColorChange();
    }, delay);
}

// callback nesting -> callback hell
changeColor("red", 1000, () => {
    changeColor("orange", 1000, ()=> { // iske mtlb hai red k ek second baad orange color me change ho jayega
        changeColor("green", 1000, ()=> { // iske mtlb hai orange k ek second baad green color me change ho jayega
            changeColor("yellow", 1000, ()=> {
                changeColor("blue", 1000);
            });
        });  
    });
});
// changeColor("orange", 2000);
// changeColor("green", 3000);