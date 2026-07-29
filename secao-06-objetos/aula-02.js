//Objeto com propriedaddes aninhadas

const aluno = {
    nome: "Matheus",
    idade: 28,
    profissao: "Aluno",
    endereco: {
        rua: "Angelina",
        complemento: "Proximo ao presidio",
        cep: 123123
    }
}

//Array com objeto

const alunos = [
    {
    nome: "Gabriel",
    idade: 22,
    profissao: "Auxiliar de TI",
    endereco: {
        rua: "Angelina",
        complemento: "Proximo ao presidio",
        cep: 123123
    }},
    {
    nome: "Matheus",
    idade: 18,
    profissao: "Aluno",
    endereco: {
        rua: "Angelina",
        complemento: "Proximo ao presidio",
        cep: 123123
    }},
]

console.log(alunos[0]);

alunos.forEach((aluno)=>{
    console.log(`Aluno(a) ${aluno.nome}`);
    console.log(`Idade atual ${aluno.idade}`);
    console.log("==============");
    
    
})