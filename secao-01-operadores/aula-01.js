//Iniciando com lógica de programação

//var(Legado): Escopo de função (pode vazar de um ifou for). Pode ser reatribuído e redeclarado . Sofre içamento (acessível antes da declaração como undefined).
//let(Variável Moderna): Escopo de bloco (vive apenas entre {}). Pode ser reatribuído, mas não pode ser redeclarado no mesmo escopo.
//const(Constante Moderna): Escopo de bloco. Não pode ser reatribuído nem redeclarado. Importante: Se for um objeto ou array, suas propriedades/elementos internos podem ser alterados.

console.log("teste")
console.log("teste2")
console.log("teste3")
//Essa linha não é lida pelo código console.log("teste4")
console.log("teste5")

var nota1 = 20;
var nota2 = 40;

let nota3 = 15;
let nota4 = 30;

const nota5 = 30;
const nota6 = 60;

var resultado1 = nota1+nota2;
let resultado2 = nota3+nota4;
const resultado3 = nota5+nota6;

console.log(resultado1);
console.log(resultado2);
console.log(resultado3);

// ---------------- CALCULOS --------------------

const media = (nota1+nota2+nota3+nota4+ (nota5 - nota6)) / 3;
console.log("Essa é a média dos seus números " + media);

// celcius em fahrenheit
// multiplicamos a temperatura °C por 1,8 e somamos 38

const temp = 29
const resultTemp = (temp * 1.8) + 32
console.log("A temperatura em fahrenheit é: "+ resultTemp);
