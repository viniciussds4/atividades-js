//Laço For ex. 2


const readline = require("readline-sync");

let quantidadePares = 0;
let quantidadeImpares = 0;

for (let i = 0; i < 10; i++) {
    let numero = readline.questionInt(`Digite o ${i + 1} numero: `);

    if (numero % 2 === 0) {
        quantidadePares++;
    } else {
        quantidadeImpares++;
    }
}
console.log("---");
console.log("Total de numeros Pares: " + quantidadePares);
console.log("Total de numeros Impares: " + quantidadeImpares);