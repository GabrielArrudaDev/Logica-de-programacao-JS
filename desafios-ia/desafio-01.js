//Crie uma função chamada saudacao que aceite um nome como parâmetro e retorne a frase: "Olá, [nome]! Seja bem-vindo ao mundo do JS!".

//Dica: Use const para declarar a função e console.log para exibir o resultado.

function saudacao(nome) {
    return `Ola ${nome}! Seja bem vindo ao mundo do JS!`
}

const nome = saudacao("Matheus");

console.log(nome);

//----------------- SOLUÇÃO IA ----------------

const saudacao1 = function(nome) {
    console.log(`Olá, ${nome}! Seja bem-vindo ao mundo do JS!`);
}

saudacao1("Ana"); // Saída: Olá, Ana! Seja bem-vindo ao mundo do JS!
