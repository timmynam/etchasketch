const container = document.getElementById("container");
const resizeBtn = document.getElementById("resizeBtn");

const CONTAINER_SIZE = 960;

function createGrid(size){
    container.innerHTML = "";
    const squareSize = CONTAINER_SIZE/size;
    
    for(let i = 0; i < size * size; i++){
        const square = document.createElement("div")
        square.classList.add("square")

        square.style.width = `${squareSize}px`
        square.style.height = `${squareSize}px`

        // Storing darkness level
        square.dataset.darkness = 0;

        square.addEventListener('mouseenter', () =>{
            darkenSquare(square)
        });
        
        container.appendChild(square)
    }
}

function darkenSquare(square){
    let darkness = Number(square.dataset.darkness);

    if(darkness < 10){
        darkness += 1;
        square.dataset.darkness = darkness;

        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256)

        square.style.backgroundColor = `rgb(${r},${g},${b})`
        square.style.opacity = darkness / 10
    }
}

// Button Logic
resizeBtn.addEventListener('click', () => {
    let size = prompt("Enter a number of squares on each size! (0-100)")
    size = Number(size);

    if(size < 1 || size > 100 || !size){
        alert("Please enter a valid number between 1 and 100.")
        return;
    }
    createGrid(size);
})

createGrid(16); 

