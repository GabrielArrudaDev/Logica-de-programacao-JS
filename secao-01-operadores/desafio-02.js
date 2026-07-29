//Calculadora de juros simples (J = P * i * n) onde:
//J = Juros 
//P = Valor do presente
//i= Taxa de Juros
//n = Número de meses

const presente = 100;
const taxaJuros = 0.03; // 3%
const meses = 5;

const juros = presente * taxaJuros * meses;
const valorTotal = presente + juros
console.log(`O juros é de ${juros} reais, com valor total de ${valorTotal} reais`);

