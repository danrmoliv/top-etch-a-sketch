containerDiv = document.querySelector('.container')

const computedStyleContainer = window.getComputedStyle(containerDiv);

let containerWidth = parseInt(computedStyleContainer.width);
let containerHeight = parseInt(computedStyleContainer.height);
let rowHeight = 0;

let gridSize = 16;
createGrids(gridSize);


buttonGS = document.querySelector('button');

buttonGS.addEventListener('click', () => {
    gridSize = prompt("Select grid size between 2 and 100");

    if (gridSize >= 100) {
        gridSize = 100;
    } else if (gridSize <= 2) {
        gridSize = 2;
    }
    
    createGrids(gridSize)
});


function createGrids(gridSize) { 

    containerDiv.innerHTML =''

    if ((containerHeight % gridSize) === 0) {
        
        rowHeight = containerHeight/gridSize;

    } else {
        containerHeight = containerHeight - (containerHeight % gridSize);
        containerWidth = containerHeight;

        containerDiv.style.width = `${containerWidth}px`;
        containerDiv.style.height = `${containerHeight}px`;

        rowHeight = containerHeight/gridSize;

    }


    for(i=1; i<=gridSize; i++){
        divRow = document.createElement('div');
        divRow.classList.add("row");
        divRow.style.height = `${rowHeight}px`;


        for(j=1; j<=gridSize; j++){
            squareDiv = document.createElement('div');
            squareDiv.classList.add("squarediv");

            divRow.appendChild(squareDiv);
        }
        
        containerDiv.appendChild(divRow);
    };


    allSquares = document.querySelectorAll('.squarediv');

    allSquares.forEach((square) => {
        square.addEventListener('mouseenter', () => {
            square.style.backgroundColor = 'red';
            
        });
    });

};
