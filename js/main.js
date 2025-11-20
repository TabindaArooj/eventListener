let para = document.querySelector("#para");
para.innerText = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi ";
para.style.fontSize = "1.5rem"
// for card
let stdName = ["Ali", "Hassan", "Asfand"];
let stdRoll = ["123", "456", "789"];

// Populated inputs
// let nameInput = document.querySelector("#nameInput");
// nameInput.value = stdName[2];

// let rollInput = document.querySelector("#rollInput");
// rollInput.value = stdRoll[1];

//  Populated spans
let Name = document.querySelector("#name");
Name.innerText = stdName[2];

let rollNO = document.querySelector("#rollNO");
rollNO.innerText = stdRoll[2];

let clrChange = document.querySelector("#clrChange")
// function using eventlistener
clrChange.addEventListener("click", () => {
    Name.style.color = "red"
    rollNO.style.color = "grey"
});


let Name1 = document.querySelector("#name1");
Name1.innerText = stdName[1];

let rollNO1 = document.querySelector("#rollNO1");
rollNO1.innerText = stdRoll[0];

let clrChange1 = document.querySelector("#clrChange1")
clrChange1.addEventListener("click", () => {
    Name1.style.color = "red";
    rollNO1.style.color = "grey";
});


// using class

// let stdsName = ["Ali", "Hassan", "Asfand"];
// let stdsRoll = ["123", "456", "789"];

// let name1 = document.querySelectorAll(".name")[0];
// let roll1 = document.querySelectorAll(".rollNO")[0];
// let btn1 = document.querySelectorAll(".clrChange")[0];

// name1.innerText = stdsName[0];
// roll1.innerText = stdsRoll[0];

// btn1.addEventListener("click", () => {
//   name1.style.color = "red";
//   roll1.style.color = "grey";
// });


// let name2 = document.querySelectorAll(".name")[1];
// let roll2 = document.querySelectorAll(".rollNO")[1];
// let btn2 = document.querySelectorAll(".clrChange")[1];

// name2.innerText = stdsName[1];
// roll2.innerText = stdsRoll[1];

// btn2.addEventListener("click", () => {
//   name2.style.color = "red";
//   roll2.style.color = "grey";
// });
