// Crie uma função que calcule o Índice de Massa Corporal (IMC). Ela deve receber peso e altura.Fórmula: $IMC = peso / (altura * altura)$A função deve retornar o valor do IMC e uma classificação (Baixo peso, Peso normal, Sobrepeso, etc) usando if/else if.

function imc(peso, altura) {
    const calculoImc = peso / (altura * altura)
    if (calculoImc <= 18.5) {
        return console.log(`Seu IMC está abaixo do peso, com valor de ${calculoImc}`);
         
    } if (calculoImc <= 24.9) {
         return console.log(`Seu IMC está adequado ao peso, com valor de ${calculoImc}`);
         
    } else {
        return console.log(`Seu IMC está acima do peso, com valor de ${calculoImc}`);
        
    }
}

imc(80, 1.80);

//----------------- SOLUÇÃO IA ----------------

function calcularIMC(peso, altura) {
    const imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Baixo peso";
    } else if (imc >= 18.5 && imc <= 24.9) {
        classificacao = "Peso normal";
    } else if (imc >= 25 && imc <= 29.9) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    return `Seu IMC é ${imc.toFixed(2)} - ${classificacao}`;
}

console.log(calcularIMC(75, 1.75)); // Saída depende do cálculo