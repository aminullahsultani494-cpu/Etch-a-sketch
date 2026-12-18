function createGrid(squaresPerSide, squareSize){

    const grid = document.querySelector("#container");

for (let i = 0; i < squaresPerSide; i++) {
    for (let j = 0; j < squaresPerSide; j++) {
        const square = document.createElement("div");
        square.style.width = squareSize + "px";
        square.style.height = squareSize + "px";

        square.classList.add("grid-square");

        grid.appendChild(square);
    
    square.addEventListener("mouseenter", () => {
if (!square.dataset.color) {

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let randomColor = `rgb(${r}, ${g}, ${b})`;
    square.dataset.color = randomColor;
    square.dataset.hoverCount = 1;
    square.style.backgroundColor = randomColor;
    square.style.opacity = 0.1;

    } else {
    let currentCount = parseInt(square.dataset.hoverCount);
        currentCount++;
        square.dataset.hoverCount = currentCount;
        
        let newOpacity = currentCount * 0.1;
        if (newOpacity > 1) {
            newOpacity = 1; // Cap it at 100%
        }
        
        square.style.backgroundColor = square.dataset.color;
        square.style.opacity = newOpacity;

}
    })


}
}

   





}



    const container = document.querySelector("#container")
const button = document.querySelector("#button")
button.addEventListener("click", () => {
const userNumber = parseInt(prompt("add a number: "))

 if (isNaN(userNumber)) {
        alert("enter a number please");
        return;
    }

    if (userNumber > 100) {
        userNumber = 100;
    }
container.innerHTML = "";

const pixelSize = (864 / userNumber);
createGrid(userNumber, pixelSize);


})





