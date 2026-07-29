//Includes verifica se existe o item no array e devolve verdadeiro ou falso

const nomes = ["Gabriel", "Maria", "Matheus", "Lorena", "Davi"]

const verificaNome = nomes.includes("Matheus")
console.log(verificaNome);

//Foreach repete pela quantidade de vezes que existem itens no array (ex: 5 itens no array, repete 5 vezes)

const alunos = ["Gabriel", "Maria", "Matheus", "Lorena", "Davi"]

alunos.forEach((nome) => {
    console.log(`Bem vindo(a) ${nome}`);
})