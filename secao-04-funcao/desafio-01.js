//Calculadora de juros simples (J = P * i * n) onde:
//J = Juros 
//P = Valor do presente
//i= Taxa de Juros
//n = Número de meses

//Function com return:

const valorDoPresente = 100;
const taxaJuros = 0.03; // 3%
const meses = 5;

function calculo(valorDoPresente, taxaJuros, meses) {
    let juros = valorDoPresente * taxaJuros * meses;
    return `O juros é de ${juros} reais`;
}

const resultado = calculo(valorDoPresente, taxaJuros, meses);

//Function sem return:

function calculo(valorDoPresente,taxaJuros, meses) {
    let juros = valorDoPresente * taxaJuros * meses;
    console.log(`O juros é de ${juros} reais`); 
}

const valor = calculo(2000, 0.03, 24); 