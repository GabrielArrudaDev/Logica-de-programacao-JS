// Crie uma função chamada caixaEletronico que receba um valor de "saque".

// Verifique se o valor é múltiplo de 10 (pois o caixa só tem notas de 10, 20 e 50).

// Se não for múltiplo de 10, exiba: "Valor inválido para as notas disponíveis".

// Se for válido, use um laço while para "sacar" o dinheiro, subtraindo do valor total até chegar a zero, e use um switch ou if dentro do laço para simular a entrega das notas. (Este é o seu maior desafio!)
function caixaEletronico(saque) {
    // 1. Verificação inicial: O valor é múltiplo de 10?
    if (saque % 10 !== 0) {
        console.log("Valor inválido para as notas disponíveis");
        return; // Para a execução aqui
    }

    console.log(`Iniciando saque de R$ ${saque}...`);

    // 2. Laço enquanto ainda houver valor para subtrair
    while (saque > 0) {
        if (saque >= 50) {
            console.log("Entregando nota de R$ 50");
            saque -= 50;
        } else if (saque >= 20) {
            console.log("Entregando nota de R$ 20");
            saque -= 20;
        } else if (saque >= 10) {
            console.log("Entregando nota de R$ 10");
            saque -= 10;
        }
    }

    console.log("Saque finalizado. Retire seu dinheiro.");
}

// Teste o código:
caixaEletronico(130);

//----------------- SOLUÇÃO IA ----------------

function caixaEletronico(saque) {
    // 1. Verifica se é múltiplo de 10
    if (saque % 10 !== 0) {
        console.log("Valor inválido para as notas disponíveis");
        return; // Encerra a função aqui
    }

    let valorRestante = saque;
    let notas50 = 0;
    let notas20 = 0;
    let notas10 = 0;

    // 2. Continua rodando enquanto ainda houver dinheiro para entregar
    while (valorRestante > 0) {
        if (valorRestante >= 50) {
            valorRestante -= 50;
            notas50++;
        } else if (valorRestante >= 20) {
            valorRestante -= 20;
            notas20++;
        } else if (valorRestante >= 10) {
            valorRestante -= 10;
            notas10++;
        }
    }

    // 3. Exibe o resultado
    console.log(`Saque de R$${saque} realizado:`);
    if (notas50 > 0) console.log(`${notas50} nota(s) de R$50`);
    if (notas20 > 0) console.log(`${notas20} nota(s) de R$20`);
    if (notas10 > 0) console.log(`${notas10} nota(s) de R$10`);
}

caixaEletronico(180); 
/* Saída:
Saque de R$180 realizado:
3 nota(s) de R$50
1 nota(s) de R$20
1 nota(s) de R$10
*/