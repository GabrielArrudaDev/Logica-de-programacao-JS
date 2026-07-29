//Funcoes

function mostraNome() {
    console.log("Meu nome é Gabriel");
}

mostraNome();

function gerarNumeroAleatorio() {
    console.log(Math.random());
}

gerarNumeroAleatorio();

function numeroAleatorio() {
    return Math.random();
}

let numeroGerado = numeroAleatorio();

console.log(numeroGerado);


function dataAtual() {
    const data = new Date();
    return data.toDateString();
}

const data = dataAtual();
console.log(data);
