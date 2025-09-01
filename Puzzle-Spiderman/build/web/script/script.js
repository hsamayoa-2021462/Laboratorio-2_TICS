// Rompecabezas de imagen 4x4
let puzzleContainer = document.getElementById('puzzle');
let mensaje = document.getElementById('mensaje');
let piezas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, ''];
let estado = [];
let tiempo = 5; // Tiempo en segundos
let moves = 0;
let interval;
 
// Función para mezclar piezas
function mezclar(array) {
    let copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}
 
// Función para dibujar el puzzle
function dibujar() {
    puzzleContainer.innerHTML = "";
    estado.forEach((valor, i) => {
        let celda = document.createElement('div');
        celda.classList.add('celda');
        if (valor === '') {
            celda.classList.add('vacio');
        } else {
            celda.style.backgroundImage = "url('image/imagen4x4.jpg')";
            let tileNum = valor - 1;
            let row = Math.floor(tileNum / 4);
            let col = tileNum % 4;
            celda.style.backgroundPosition = `-${col * 100}px -${row * 100}px`;
            celda.addEventListener('click', () => mover(i));
        }
        puzzleContainer.appendChild(celda);
    });
}
 
// Función para intentar mover pieza
function mover(indice) {
    let vacio = estado.indexOf('');
    let filas = 4;
    let col = indice % filas;
    let fila = Math.floor(indice / filas);
    let colVacio = vacio % filas;
    let filaVacio = Math.floor(vacio / filas);
    if ((Math.abs(col - colVacio) === 1 && fila === filaVacio) || (Math.abs(fila - filaVacio) === 1 && col === colVacio)) {
        [estado[indice], estado[vacio]] = [estado[vacio], estado[indice]];
        moves++;
        updateMoves();
        dibujar();
        verificar();
    }
}
 
// Verificar si ganó el juego
function verificar() {
    if (JSON.stringify(estado) === JSON.stringify(piezas)) {
        clearInterval(interval);
        showModal("Felicidades! has ganado");
    }
}
 
// Actualizar el tempo
function updateTimer() {
    document.getElementById('timer').innerText = `Tiempo restante: ${tiempo} segundos`;
}
 
// Actualizar el numero de movimientos
function updateMoves() {
    document.getElementById('moves').innerText = `Movimientos: ${moves}`;
}
 
// Función de la cuenta regresiva
function contar() {
    tiempo--;
    updateTimer();
    if (tiempo <= 0) {
        clearInterval(interval);
        showModal("Has perdido, ¡intenta de nuevo!");
    }
}
 
// Funcion para agregar el boton "Reintentar" al momento de perder
function showModal(msg) {
    document.getElementById('modal-message').innerHTML = `
        ${msg}
        <button onclick="closeModal()" class="btn modal-btn">Reintentar</button>
    `;
    document.getElementById('modal').style.display = "block";
}
 
// Cerrar modal y reiniciar el rompecabezas
function closeModal() {
    document.getElementById('modal').style.display = "none";
    reiniciar();
}
 
// Reiniciar el juego
function reiniciar() {
    estado = mezclar(piezas);
    mensaje.innerHTML = "";
    dibujar();
    tiempo = 5;
    moves = 0;
    updateTimer();
    updateMoves();
    clearInterval(interval);
    interval = setInterval(contar, 1000);
}
 
// Iniciar al cargar
reiniciar();