//Operadores Logicos

let freteGratis = true;
let estoqueDisponivel = false;

//AND = Se um for diferente do outro é false, se ambos forem false é false, se ambos forem iguais é true
console.log(freteGratis && estoqueDisponivel);

//OR = Se ambos forem true ou pelo menos 1 for true é true, se ambos forem false é false
console.log(freteGratis || estoqueDisponivel);

//NOT = Inverte o valor
console.log(!freteGratis);

let pedacosPizza = "Gabriel";
// let pedacosPizza = "";
// let pedacosPizza = 1;
// let pedacosPizza = 0;

//Dupla negação, confirma se tem algum valor ou não
console.log(!!pedacosPizza);

