/*
## Desafio 1 -
-> Crie um array com alguns cargos de uma empresa (por exemplo, "fullstack", "frontend", "backend", "mobile") 

-> Você precisa remover o cargo "backend" da lista de cargos pois esse cargo não está mais disponivel na empresa.

*/

const cargos = ["fullstack", "frontend", "backend", "mobile"]
cargos.splice(2, 1,)

console.log(cargos);


/*
## Desafio 2 - 
-> Crie um array com os nomes abaixo:
["Alice", "Lucas", "Carol", "David"];

-> Você está procurando por um nome chamado Henrique caso o nome esteja na lista mostre no console
qual a posição em que esse nome está na sua lista.
-> Caso não encontre esse nome mostre no console o nome procurado e fale que não foi encontrado na lista
*/

// 1. Crie um array com os nomes
const nomes = ["Alice", "Lucas", "Carol", "David"];

// Nome que vamos procurar (deixei em uma variável para ficar organizado)
const nomeProcurado = "Henrique";

// 2. Buscamos a posição do nome na lista
const posicao = nomes.indexOf(nomeProcurado);

// 3 e 4. Verificamos se a posição existe (se é diferente de -1)
if (posicao !== -1) {
  // Se achou, mostra a posição
  console.log(`O nome ${nomeProcurado} está na posição: ${posicao}`);
} else {
  // Se retornou -1, o nome não está na lista
  console.log(`O nome "${nomeProcurado}" não foi encontrado na lista.`);
}


/*
## Desafio 3
Crie um array com esses numeros: [5, 15, 23, 2 ]

- Você deve devolver qual é a soma de todos esses numeros usando foreach
*/

const numeros = [5, 15, 23, 2];
let soma = 0;
numeros.forEach(numero => {
  soma = soma + numero; 
});
console.log(soma);



/*
## Desafio 4
Crie um array com esses numeros: [6, 12, 5, 9, 14, 27]

- Você deve devolver um array com todos os numeros que são multiplos de 3
*/


// 1. Array inicial
const sequenciaNumeros = [6, 12, 5, 9, 14, 27];

// 2. Criamos um array vazio para guardar os números que passarem no teste
const multiplosDeTres = [];

// 3. Percorremos o array original
sequenciaNumeros.forEach(numero => {
  // Se o resto da divisão por 3 for 0, é múltiplo de 3
  if (numero % 3 === 0) {
    multiplosDeTres.push(numero);
  }
});

// 4. Mostramos o resultado
console.log(multiplosDeTres); 
// Resultado: [6, 12, 9, 27]

/*
## Desafio 5
Filtrar Palavras com Mais de 5 Letras usando foreach
const palavras = ["gato", "cachorro", "elefante", "peixe", "leão"];

- Você deve devolver um array com todas palavras que possuem mais de 5 letras
 */

// 1. Array inicial de palavras
const palavras = ["gato", "cachorro", "elefante", "peixe", "leão"];

// 2. Criamos um array vazio para guardar as palavras aprovadas
const palavrasFiltradas = [];

// 3. Passamos por cada palavra com forEach
palavras.forEach(palavra => {
  // Se o tamanho da palavra for MAIOR que 5
  if (palavra.length > 5) {
    // Adicionamos a palavra no nosso novo array
    palavrasFiltradas.push(palavra);
  }
});

// 4. Mostramos o resultado
console.log(palavrasFiltradas); 
// Resultado: [ 'cachorro', 'elefante' ]