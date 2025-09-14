const Increment = document.querySelector('#incrementBtn')
const Decrement = document.querySelector('#decrementBtn')
const Reset = document.querySelector('#reset')
const containerDiv = document.getElementById('counter');
const counterDisplay = document.getElementById('counterDisplay');

let counter = 0;

Increment.addEventListener("click", () => {

    const IncDecValue = parseInt(containerDiv.value)
    
    counter = counter + IncDecValue

    counterDisplay.innerText = counter;

    console.log(counter);

})

Decrement.addEventListener("click", () => {

    const IncDecValue = parseInt(containerDiv.value)
    
    counter = counter - IncDecValue

    counterDisplay.innerText = counter;

    console.log(counter);


})

Reset.addEventListener("click", () => {

    counter = 0;
    counterDisplay.innerText = counter;
    console.log("Reset")

})

