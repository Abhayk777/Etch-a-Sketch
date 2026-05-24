const container = document.querySelector("#container")


const sketchBoard = () => {
    let size = prompt("what is the grid size")


    container.style.setProperty('--x', size);

    const cellSize = 100/size

    const randomizer = () =>{
        const letters = "0123456789ABCDEF"
        let colour = "#"
        for(i = 0; i < 6; i++){
            colour += letters[Math.floor(Math.random()*16)]
        }
        return colour
    }

    for (i = 0 ; i < size*size ; i++){
        const boxes = document.createElement("div")
        
        boxes.classList.add("cell");

        boxes.setAttribute("id", "box")

        boxes.style.width = `${cellSize}%`
        boxes.style.height = `${cellSize}%`

        container.appendChild(boxes)
        boxes.addEventListener("mouseover", () => {
        boxes.style.backgroundColor = randomizer()
    })
    }

}

sketchBoard()

const eraser = document.createElement("button")
eraser.setAttribute("type", "button",)
eraser.textContent = "ERASER"
document.body.appendChild(eraser)
eraser.addEventListener("click", () => {
    const cells = document.querySelectorAll("#box")  
    for (i = 0 ; i < cells.length ; i++){
        cells[i].style.backgroundColor = "#f1f1f1"

    }
        
})

const reseter = document.createElement("button")
reseter.setAttribute("type", "button",)
reseter.textContent = "RESET"
document.body.appendChild(reseter)
reseter.addEventListener("click", () => {
    container.innerHTML = ""
    sketchBoard()

})




