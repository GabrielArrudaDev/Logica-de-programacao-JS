//Funcoes anonimas

let soma = function (numb1, numb2) {
    return numb1 + numb2
}

console.log(soma(10, 20));

//Funcao autoexecutavel

let resultado = (function (a, b) {
    let calculo = a * b;
    console.log(`O resultado da multiplicação é: ${calculo}`);
    return calculo;
})(5, 2); 