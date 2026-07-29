// Escreva uma função que receba um número inteiro. Se o número for par, retorne "O número X é par". Se for ímpar, retorne "O número X é ímpar".

// Dica: Lembre-se do operador de resto da divisão

function verificador(numb) {
    if (numb % 2 === 0) {
        return `O número ${numb} é par`
    } else{
        return `O número ${numb} é ímpar`
    }
}

const numero = verificador(3);

console.log(numero);

//----------------- SOLUÇÃO IA ----------------

function parOuImpar(numero) {
    if (numero % 2 === 0) {
        return `O número ${numero} é par`;
    } else {
        return `O número ${numero} é ímpar`;
    }
}

console.log(parOuImpar(3)); // Saída: O número 7 é ímpar