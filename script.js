
const Player = (mark) => {

    const getMark = () => mark;

    return { getMark }
}

const Gameboard = (() => {
    let board = [["", "", ""], ["", "", ""], ["", "", ""]];

    function getBoard() {
        return board;
    }

    function setTile(val, col, row) {
        board[row][col] = val
    }
    function reset() {
        board = [["", "", ""], ["", "", ""], ["", "", ""]];
    }

    return { getBoard, setTile, reset }
})();
//Gameboard.setTile("X", 1, 1)

const GameController = ((board) => {

    const player1 = Player("X")
    const player2 = Player("O")
    let currPlayer = player1;
    let win = false;


    const playRound = (x, y) => {
        if (win == false) {
            board.setTile(currPlayer.getMark(), x, y);
            DisplayController.updateUI();
            switchPlayer();
            doLogic();
        } else {
            win = false;
            DisplayController.resetUI();
            board.reset();
        }

    }

    const switchPlayer = () => {
        if (currPlayer === player1) {
            currPlayer = player2;
        } else {
            currPlayer = player1;
        }
    }

    const doLogic = () => {
        let currBoard = board.getBoard();
        let w;
        //test column
        for (let i = 0; i < 3; i++) {
            if (currBoard[i][0] !== "" &&
                currBoard[i][0] === currBoard[i][1] && currBoard[i][0] === currBoard[i][2]
            ) {
                w = currBoard[i][0];
                let winners = [[i, 0], [i, 1], [i, 2]];
                declareWinner(winners, w);
                console.log(currBoard[i][0]);
            }
        }
        //test row
        for (let i = 0; i < 3; i++) {
            if (currBoard[0][i] !== "" &&
                currBoard[0][i] === currBoard[1][i] && currBoard[0][i] === currBoard[2][i]
            ) {
                w = currBoard[0][i];
                let winners = [[0, i], [1, i], [2, i]];
                declareWinner(winners, w);
                console.log(currBoard[0][i]);
            }
        }
        //test diagonals
        if (currBoard[0][0] !== "" &&
            currBoard[0][0] === currBoard[1][1] && currBoard[1][1] === currBoard[2][2]
        ) {
            w = currBoard[1][1];
            let winners = [[0, 0], [1, 1], [2, 2]];
            declareWinner(winners, w);
            console.log(currBoard[1][1]);
        }
        if (currBoard[2][0] !== "" &&
            currBoard[2][0] === currBoard[1][1] && currBoard[1][1] === currBoard[0][2]
        ) {
            w = currBoard[1][1];
            let winners = [[2, 0], [1, 1], [0, 2]];
            declareWinner(winners, w);
            console.log(currBoard[1][1]);
        }
    }

    const declareWinner = (winners, w) => {
        console.log(winners)
        DisplayController.winUI(winners, w);
        win = true;
    }

    const getCurrPlayer = () => { return currPlayer; }

    return { playRound, getCurrPlayer }
})(Gameboard);


const DisplayController = ((game) => {
    console.log("HELLO");

    let tiles = []
    let board = document.getElementById("board");
    let boardText = document.getElementById("text")

    setupUI();

    function setupUI() {
        board.innerHTML = "";
        for (let i = 0; i < 3; i++) {
            let r = [];
            let row = document.createElement('div');
            row.classList.add("row");

            for (let j = 0; j < 3; j++) {

                let t = document.createElement('div');
                t.classList.add("tile");
                row.appendChild(t);
                r.push(t);
                t.addEventListener("click", () => {
                    if (t.innerHTML == "") {
                        game.playRound(j, i)
                    }
                })
            }
            tiles.push(r);
            board.appendChild(row);
        }

    }

    function updateUI() {

        let b = Gameboard.getBoard();
        for (let i = 0; i < tiles.length; i++) {
            for (let j = 0; j < tiles[i].length; j++) {
                if (b[i][j] != "") {
                    tiles[i][j].innerHTML = b[i][j];
                }


            }
        }
        let p = game.getCurrPlayer();
        if (p.getMark() == "X") {
            boardText.innerHTML = `It is player 1's turn`
        } else {
            boardText.innerHTML = `It is player 2's turn`
        }

    }

    const resetUI = () => {
        
        for(let i = 0; i < tiles.length; i++){
            for(let j = 0; j < tiles[0].length; j++){
                tiles[i][j].innerHTML = ``;
                tiles[i][j].style.backgroundColor = ``;
            }
        }
    }

    const winUI = (winners, w) => {

        for (let i = 0; i < winners.length; i++) {
            tiles[winners[i][0]][winners[i][1]].style.backgroundColor = "green";
        }

        boardText.innerHTML = `${w} HAS WON`;
    }


    return { updateUI, winUI, resetUI };
})(GameController);

