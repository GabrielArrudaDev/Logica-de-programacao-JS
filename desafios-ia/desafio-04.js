// Crie uma função que receba um número e imprima a tabuada desse número de 1 a 10 no console.

// Exemplo de saída: 5 x 1 = 5, 5 x 2 = 10

function calculadora(numb) {
    for (let i = 1; i <= 10; i++) {
        let calculo = i * numb;
        console.log(`${numb} X ${i} = ${calculo}`);
    }
}

calculadora(5);

//----------------- SOLUÇÃO IA ----------------

function tabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}

tabuada(5); 
/* Saída: 
5 x 1 = 5
5 x 2 = 10
...
*/