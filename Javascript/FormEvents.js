let form = document.querySelector("form");

form.addEventListener("submit", function(event){
    event.preventDefault();
//     // console.log("form submitted");
//     console.dir(form);


// // Extracting Form Data
// // let inp = document.querySelector("input");
// // console.dir(inp);
// // console.log(inp.value);
// // let user = document.querySelector("#user");
// let user = this.elements[0];  // form.elements[0]
// // let pass = document.querySelector("#pass");
// let pass = this.elements[1]; 

// console.log(user.value);
// console.log(pass.value);

// alert(`Hi ${user.value}, your password is set to ${pass.value}`);
});

// More Events
let user = document.querySelector("#user");

user.addEventListener("change",function() {
    console.log("change event");
    console.log("final value = ", this.value);
});

user.addEventListener("input",function() {
    console.log("input event");
    console.log("final value = ", this.value);
});
