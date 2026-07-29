//Estrutura de controle
// SWITCH

//Switch: verifica casos

const codigoPromocao = 10;
let desconto = 0;
let nomeProduto = ""; 

switch (codigoPromocao) {
    case 10:
        nomeProduto = "tênis";
        desconto = 10;
        //console.log(`O valor de desconto do seu ${nomeProduto} é de ${desconto}%`);
        break;
    case 20:
        nomeProduto = "camiseta";
        desconto = 20;
        break;
    case 30:
        nomeProduto = "blusa";
        desconto = 30;
        break;
    case 40:
        nomeProduto = "calça";
        desconto = 40;
        break;
    default: 
        nomeProduto = "produto";
        console.log("Produto não encontrado");
        break;
}

if (codigoPromocao == 10) {
    console.log(`O valor de desconto do seu ${nomeProduto} é de ${desconto}%`);
} else {
    console.log(`O valor de desconto da sua ${nomeProduto} é de ${desconto}%`);
}
