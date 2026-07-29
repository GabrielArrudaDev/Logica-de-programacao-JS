// crie um algoritmo de pilha
/**
 * devera ter uma função para retornar o tamanho da pilha
 * função para adicionar um elemento na pilha
 * função para retornar qual é o ultimo elemento da pilha
 * função para remover o ultimo elemento da pilha e retornar qual foi o elemento removido
 * função para limpar a pilha e zerar ela.
 */

function criarPilha (){
    let elementos = [];

    function adicionar (elemento){
        elementos.push(elemento)
    }

    function pilhaEstaVazia(){
        return elementos.length === 0;
    }

    function tamanho(){
        return elementos.length;
    }

    function topoPilha (){
        if (pilhaEstaVazia()) {
            return "A pilha está vazia"
        }
        return elementos[elementos.length -1]
    }

    function remover() {
        if (pilhaEstaVazia()) {
            return "A pilha está vazia"
        }
        return elementos.pop();
    }

    function limpar() {
        elementos = [];
    }

    return{
        adicionar,
        tamanho,
        pilhaEstaVazia,
        topoPilha,
        remover,
        limpar
    }
}

let pilha = criarPilha();

pilha.adicionar(10);
pilha.adicionar(20);
pilha.adicionar(30);

console.log(`O tamanho da pilha é ${pilha.tamanho()}`);
console.log(`O ultimo elemento da pilha é ${pilha.topoPilha()}`);
console.log(`Removendo o ultimo elemento da pilha ${pilha.remover()}`);

pilha.limpar();

console.log(`O tamanho da pilha é ${pilha.tamanho()}`);
