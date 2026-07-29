//Funcoes com parametros

function mostraNome(nome) {
    console.log(`Seja bem vindo ${nome} ao sistema!`);
}

mostraNome("Gabriel");

const nota1 = 5;
const nota2 = 7;
const nota3 = 8;
const nomeAluno = "Gabriel";

function calculoMedia(nota1,nota2, nota3, nomeAluno) {
    let media = (nota1 + nota2 + nota3) / 3
    return `O aluno ${nomeAluno} teve uma média de ${media}`;
}

const mediaMatheus = calculoMedia(nota1, nota2, nota3, nomeAluno);
const mediaLorena = calculoMedia(6, 7, 6, "Matheus");
console.log(mediaMatheus);
console.log(mediaLorena);
