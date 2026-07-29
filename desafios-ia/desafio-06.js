// Faça um programa que simule uma contagem regressiva para o lançamento de um foguete, de 10 até 0, e ao final imprima "FOGO!". Use o laço que você achar mais adequado.

let contagem = 10;

do {
    console.log(contagem);
    contagem--;
    
} while (contagem >= 0);
    console.log("Fogo!");

//----------------- SOLUÇÃO IA ----------------

let contador = 10;

while (contador >= 0) {
    if (contador === 0) {
        console.log("FOGO!");
    } else {
        console.log(contador);
    }
    contador--; // É o mesmo que contador = contador - 1
}