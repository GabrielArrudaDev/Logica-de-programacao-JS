//FindIndex

const alunos = ["Gabriel", "Maria", "Matheus", "Lorena", "Davi"]

const buscaAluno = alunos.findIndex((aluno)=>{
    return aluno === "Matheus"
})

console.log(buscaAluno);


//MAP

const nomes = ["Gabriel", "Maria", "Matheus", "Lorena", "Davi"]
const buscaNome = alunos.map((nome)=>{
    return nome + "#"
})

console.log(buscaNome);


const numeros = [2, 4, 6]
const valoresDobrados = numeros.map((numero)=>{
    return numero * 2
})

console.log(valoresDobrados);
