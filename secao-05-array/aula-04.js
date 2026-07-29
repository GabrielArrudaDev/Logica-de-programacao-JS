//Filter - Find

const numeros = [1, 5, 10, 15, 20]

const numerosFiltrados = numeros.filter((numero)=>{
    return numero > 10
})

console.log(numerosFiltrados);

const nomes = ["gato", "cachorro", "elefante", "peixe", "leão"];

const filtroNomes = nomes.filter((nome)=>{
    if (nome.length >= 5) {
        return nome
    }
})

console.log(filtroNomes);

//Find

const alunos = ["Gabriel", "Maria", "Matheus", "Lorena", "Davi"]

const buscaNome = alunos.find((aluno, index)=>{
    if (aluno === "Maria"){
        console.log(`O aluno ${aluno} está na posição ${index}`);
        
        return aluno
    }
})
const buscaNomePorTamanho = alunos.find((aluno) => aluno.length > 5);

console.log(buscaNome);
console.log(buscaNomePorTamanho);

