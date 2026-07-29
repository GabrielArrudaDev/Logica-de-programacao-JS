//Calcule a idade atual

const nascimento = 2004;
const anoAtual = 2026;
const calculoIdade = anoAtual - nascimento;
console.log(`Atualmente você tem ${calculoIdade} anos de idade`);

//Converta horas em minutos

const hora = 3;
const minutos = 60;
const converterHorasEmMinutos = hora * minutos;
console.log(`${hora} horas tem ${converterHorasEmMinutos} minutos`);

//Troque os valores de A e B sem criar novas variaveis

let a = 5;
let b = 10;

a = a + b // 15
b = a - b; // 5
a = a - b; // 15 - 5

console.log(a);
console.log(b);

// Se pudesse criar uma variavel:

let c = 5;
let d = 10;
let auxiliar = c;

c = d; // 10
d = auxiliar // 5 pois o auxiliar armazenou o numero do C

console.log(c);
console.log(d);
