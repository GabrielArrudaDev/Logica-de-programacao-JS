// Crie uma função que receba um número inteiro positivo $N$. Usando um laço de repetição, calcule a soma de todos os números de 1 até $N$.Exemplo: Se $N = 4$, o resultado deve ser 10 ($1+2+3+4$).

function calc(numb) {
    let soma = 0;
    for (let i = 1; i <= numb; i++) {
        soma += i;        
    }
    return soma
}

console.log(calc(4));

//----------------- SOLUÇÃO IA ----------------

function somatoria(n) {
    let soma = 0;
    
    for (let i = 1; i <= n; i++) {
        soma += i; // É o mesmo que soma = soma + i
    }
    
    return soma;
}

console.log(somatoria(4)); // Saída: 10 (pois 1+2+3+4 = 10)