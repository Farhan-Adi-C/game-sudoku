let numSelected = null;
let tileSelected = null;

let errors = 0;


const baseSolution = [
    "387491625", "241568379", "569327418",
    "758619234", "123784596", "496253187",
    "934176852", "675832941", "812945763"
];

let board = [];
let solution = [];

function generateRandomSudoku() {
    let tempSolution = baseSolution.map(row => row.split(""));


    for (let i = 0; i < 9; i += 3) {
        let rows = [i, i + 1, i + 2].sort(() => Math.random() - 0.5);
        let originalRows = [tempSolution[i], tempSolution[i+1], tempSolution[i+2]];
        tempSolution[i] = originalRows[rows.indexOf(i)];
        tempSolution[i+1] = originalRows[rows.indexOf(i+1)];
        tempSolution[i+2] = originalRows[rows.indexOf(i+2)];
    }

    solution = tempSolution.map(row => row.join(""));

   
    let holes = 45; 
    board = solution.map(row => row.split(""));
    
    let removed = 0;
    while (removed < holes) {
        let r = Math.floor(Math.random() * 9);
        let c = Math.floor(Math.random() * 9);
        if (board[r][c] !== "-") {
            board[r][c] = "-";
            removed++;
        }
    }
    board = board.map(row => row.join(""));
}
window.onload = () => {
    generateRandomSudoku()
    setGame()

}

function setGame() {

    // for button number to select
    for(let i = 1; i <= 9; i++) {
        let number = document.createElement("div");
        number.id = i;
        number.innerText = i;
        number.classList.add("number");
        document.getElementById("digits").appendChild(number);
        number.addEventListener("click", selectedNumber)
    }

    // for board game
    for(let r = 0; r < 9; r++ ) {
        for(let c = 0; c < 9; c++ ) {
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            tile.classList.add("tile");
            document.getElementById("board").append(tile);
            tile.addEventListener("click", selectTile);

            if(board[r][c] !== "-") {
                tile.innerText = board[r][c];
                tile.classList.add("tile-start");
            }

            if(r == 2 || r == 5) {
                tile.classList.add("bottom-border");
            }

            if(c == 2 || c == 5) {
                tile.classList.add("right-border");
            }

        }
    }
}

function selectedNumber() {
    if(numSelected !== null) {
        numSelected.classList.remove("number-selected");
    }
    numSelected = this;
    numSelected.classList.add("number-selected");
}

function selectTile() {
    if(numSelected) {
        if(this.innerText !== "") {
            return;
        }
       
        let coordinate = this.id.split("-");
        let r = parseInt(coordinate[0])
        let c = parseInt(coordinate[1])
        
        if(solution[r][c] == numSelected.id) {
            this.innerText = numSelected.id
        }
        else {
            errors += 1;
            document.getElementById("errors").innerText = errors;
        }

    }

}