const aluno = {
    nome: "Matheus",
    idade: 28,
    profissao: "Aluno",
    peso: 70,
    saudacao: function (){
        console.log("Isso é uma função");
    }
}

aluno.profissao = "Programador"
aluno.altura = 1.80

console.log(aluno);

aluno.saudacao();

const calculos = {
    soma: function (numero1, numero2){
        return numero1 + numero2
    },
    subtrair: function (numero1, numero2){
        return numero1 - numero2
    }
}

const resultadoSoma = calculos.soma(10,20)
const resultadoSubtracao = calculos.subtrair(10,20)

console.log(resultadoSoma);
console.log(resultadoSubtracao);


//This

const calcular = {
    n1: 10,
    n2: 20,
    soma: function (){
        return this.n1 + this.n2
    },
    subtrair: function (){
        return this.n1 - this.n2
    }
}

const resultado = calcular.soma();
console.log(resultado);

