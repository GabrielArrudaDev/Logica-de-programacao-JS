// Crie uma constante chamada converterParaFahrenheit que armazene uma função anônima. Essa função deve receber uma temperatura em Celsius e retornar o valor convertido para Fahrenheit.Fórmula: $F = (C * 9/5) + 32$

const converterParaFahrenheit = function name(celsius) {
    return (celsius * 9/5) + 32;
}

console.log(converterParaFahrenheit(30));

//----------------- SOLUÇÃO IA ----------------

const converterParaFahrenheit1 = function(celsius) {
    return (celsius * 9 / 5) + 32;
};

console.log(converterParaFahrenheit1(30)); // Saída: 86
