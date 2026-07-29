// Crie uma função que receba o nome de uma fruta.

// Se for "maçã", exiba: "Não vendemos esta fruta aqui".

// Se for "kiwi", exiba: "Estamos com escassez de kiwis".

// Se for "melancia", exiba: "Aqui está, são 3 reais o quilo".

// Caso contrário, exiba um erro: "Fruta inválida".

function verificarNome(fruta) {
    switch (fruta) {
        case "Maça": 
            console.log("Não vendemos essa fruta");
            break;
        case "Kiwi": 
            console.log("Estamos com escassez de kiwis");
            break;
        case "Melância": 
            console.log("Aqui está, são 3 reais o quilo");
            break;
    
        default:
            console.log("Fruta inválida");
            break;
    }
}
verificarNome("Kiwi");

//----------------- SOLUÇÃO IA ----------------

function escolherFruta(fruta) {
    switch (fruta.toLowerCase()) {
        case "maçã":
            console.log("Não vendemos esta fruta aqui");
            break;
        case "kiwi":
            console.log("Estamos com escassez de kiwis");
            break;
        case "melancia":
            console.log("Aqui está, são 3 reais o quilo");
            break;
        default:
            console.log("Fruta inválida");
    }
}

escolherFruta("melancia"); // Saída: Aqui está, são 3 reais o quilo