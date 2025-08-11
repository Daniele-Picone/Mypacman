const gameMap = document.querySelector('.gameMap');

const map = [
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,4,1],
    [1,0,1,1,0,1,1,1,0,1],
    [1,0,1,1,0,1,1,1,0,1],
    [1,0,0,0,0,3,0,0,0,1],
    [1,1,1,1,0,0,1,1,1,1],
    [1,0,0,0,0,0,1,1,0,1],
    [1,0,1,1,0,0,1,1,0,1],
    [1,0,1,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1],
];

let palmanPosition; // Memorizza la posizione di Palman
let ghosts = []; // Array per memorizzare i fantasmi
let score = 0; // Variabile per memorizzare il punteggio
let remainingPoints = 0; // Contatore delle palline rimanenti

// Creiamo un elemento per visualizzare il punteggio
const scoreDisplay = document.createElement("div");
scoreDisplay.style.color = "white";
scoreDisplay.style.position = "absolute";
scoreDisplay.style.top = "20px";
scoreDisplay.style.left = "20px";
scoreDisplay.textContent = `Punteggio: ${score}`;
document.body.appendChild(scoreDisplay);

function gameDesigner() {
    gameMap.innerHTML = ''; // Pulisce la mappa prima di ricrearla
    remainingPoints = 0; // Resetta il contatore delle palline

    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");

            if (map[row][col] === 1) {  
                cell.classList.add("wall"); // Aggiunge la classe "wall" per i muri
            } else if (map[row][col] === 3) {  
                cell.classList.add("palman"); // Aggiunge la classe "palman" per il personaggio
                palmanPosition = { row, col }; // Memorizza la posizione iniziale di Palman
            } else if (map[row][col] === 4) {  
                cell.classList.add("ghost"); // Aggiunge la classe "ghost" per i fantasmi
                ghosts.push({ row, col, element: cell }); // Aggiunge il fantasma all'array
            } else if (map[row][col] === 0) {  
                cell.classList.add("point"); // Aggiunge la classe "point" per i punti
                remainingPoints++; // Incrementa il contatore delle palline
            }

            gameMap.appendChild(cell); // Aggiunge la cella alla mappa
        }
    }
}

function checkWin() {
    if (remainingPoints === 0) {
        alert("Hai vinto! Punteggio: " + score); // Messaggio di vittoria
        clearInterval(ghostInterval); // Ferma il movimento dei fantasmi
    }
}

function checkCollision() {
    ghosts.forEach(ghost => {
        if (ghost.row === palmanPosition.row && ghost.col === palmanPosition.col) {
            alert("Game Over! Punteggio: " + score); // Messaggio di Game Over
            clearInterval(ghostInterval); // Ferma il movimento dei fantasmi
            document.removeEventListener("keydown", handleKeyDown); // Disabilita i movimenti di Palman
        }
    });
}

function handleKeyDown(event) {
    let newRow = palmanPosition.row;
    let newCol = palmanPosition.col;

    // Aggiorna la posizione in base alla freccia premuta
    if (event.key === "ArrowUp") newRow--;
    if (event.key === "ArrowDown") newRow++;
    if (event.key === "ArrowLeft") newCol--;
    if (event.key === "ArrowRight") newCol++;

    // Controlla se la nuova posizione è valida (non è un muro e non esce dai bordi)
    if (map[newRow] && map[newRow][newCol] !== 1) {
        // Rimuove la classe "palman" dalla cella attuale
        const oldIndex = palmanPosition.row * map[0].length + palmanPosition.col;
        document.querySelectorAll(".cell")[oldIndex].classList.remove("palman");

        // Aggiorna la posizione di Palman
        palmanPosition.row = newRow;
        palmanPosition.col = newCol;

        // Ottiene la nuova cella
        const newIndex = palmanPosition.row * map[0].length + palmanPosition.col;
        const newCell = document.querySelectorAll(".cell")[newIndex];

        // Se Palman mangia una pallina, aumenta il punteggio
        if (newCell.classList.contains("point")) {
            newCell.classList.remove("point"); // Rimuove la pallina
            score += 10; // Aumenta il punteggio di 10 punti
            remainingPoints--; // Decrementa il contatore delle palline
            scoreDisplay.textContent = `Punteggio: ${score}`; // Aggiorna il display del punteggio
            checkWin(); // Controlla se il gioco è vinto
        }

        // Aggiunge la classe "palman" alla nuova cella
        newCell.classList.add("palman");

        // Controlla se Palman collide con un fantasma
        checkCollision();
    }
}

document.addEventListener("keydown", handleKeyDown);

function moveGhosts() {
    ghosts.forEach(ghost => {
        let directions = [
            { row: -1, col: 0 },  // Su
            { row: 1, col: 0 },   // Giù
            { row: 0, col: -1 },  // Sinistra
            { row: 0, col: 1 }    // Destra
        ];

        let validMoves = directions.filter(dir => {
            let newRow = ghost.row + dir.row;
            let newCol = ghost.col + dir.col;
            return map[newRow] && map[newRow][newCol] !== 1; // Evita i muri e i bordi
        });

        if (validMoves.length > 0) {
            let move = validMoves[Math.floor(Math.random() * validMoves.length)];

            // Rimuove il fantasma dalla posizione attuale
            ghost.element.classList.remove("ghost");

            // Aggiorna la posizione
            ghost.row += move.row;
            ghost.col += move.col;
            ghost.element = document.querySelectorAll(".cell")[ghost.row * map[0].length + ghost.col];

            // Aggiunge la classe "ghost" alla nuova posizione
            ghost.element.classList.add("ghost");

            // Controlla se il fantasma collide con Palman
            checkCollision();
        }
    });
}

const ghostInterval = setInterval(moveGhosts, 1000); // Muove i fantasmi ogni secondo

gameDesigner(); // Disegna la mappa iniziale