const numeros = [1, 2, 3, 4, 5]

//.push > Adiciona 1 ou mais valores no final do array 
numeros.push(30);
console.log("Push " +numeros);

//.pop > Deleta o ultimo valor do array 
numeros.pop()
console.log("Pop " +numeros);

// .unshift > Adiciona 1 ou mais valores no inicio do array
numeros.unshift(0, 0.5, 0.75)
console.log("Unshift " + numeros);

// .shift > Deleta o primeiro valor do array
numeros.shift();
console.log("Shift " + numeros);

//.splice > Remove e adiciona 1 ou mais valores a partir da posição escolhida (primeiro valor é posição, segundo valor é quantidade para remover, terceiro+ valor é o que precisa ser adicionado, sendo 1 ou mais itens)
//EX: A partir da posição 1, remove 2 numeros, adiciona 10/20/etc...
numeros.splice( 1, 2, 0.99)
console.log("Splice " + numeros);

const nomes = ["Gabriel", "Davi", "Matheus", "Lorena"]
nomes.splice(2, 1, "Joao", "Maria")

console.log(nomes);
