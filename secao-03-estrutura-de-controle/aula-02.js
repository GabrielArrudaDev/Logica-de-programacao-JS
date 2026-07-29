//Estrutura de controle
// FOR, WHILE, DO-WHILE

//For: é usado quando você sabe quantas vezes precisa repetir um código
let numero = 10;
let dinheiro = 5;

for (let i = 1; i <= numero; i++) {
    console.log("Posição: "+ i);
    dinheiro = dinheiro + 5;

}

console.log("Seu dinheiro é: " + dinheiro);

//-----------------------------

//While: é usado quando você precisa repetir um código enquanto a condição for verdadeira
let valor = 0;

while (valor < 5) {
    console.log("Valor é : " + valor++);
    
}

//-----------------------------

//Do while: a condição é verificada após a execução inicial do código

let contador = 0;

do {
    console.log("Contador é : " + contador++);
} while (contador < 5)