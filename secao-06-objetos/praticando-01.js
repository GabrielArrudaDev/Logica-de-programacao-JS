//crie um carrinho de compras com lista de produtos onde cada produto tem um nome e preco, calcule o total do carrinho

const carrinho = [
    {
        nome: "Tênis",
        preco: 45
    },
    {
        nome: "Camisa",
        preco: 55
    },
    {
        nome: "Blusa",
        preco: 65
    }
]

// let totalCarrinho = 0;

// carrinho.forEach((produto) => {
//     totalCarrinho = totalCarrinho + produto.preco
// })

// console.log(`O total do seu carrinho é: ${totalCarrinho}`);


function calcularTotalCarrinho (carrinho){
    let total = 0;
    let totalProdutos = carrinho.length;

    carrinho.forEach((produto) => {
    total = total + produto.preco
})
return `Seu carrinho tem ${totalProdutos} e o valor total do seu carrinho é: ${total}`
}

const totalCarrinho = calcularTotalCarrinho(carrinho)

console.log(totalCarrinho);
