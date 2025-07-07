//

import ler = require("readline-sync");


const numerosUnicos: Set<number> = new Set<number>(); 

console.log("Digite 10 valores inteiros.\n");

for (let i: number = 0; i < 10; i++) {
    
    let numeroDigitado: number = ler.questionInt(`Digite o valor ${i + 1}: `);
    
    
    numerosUnicos.add(numeroDigitado); 
    console.log(`Valor ${numeroDigitado} adicionado ao Set.`);
}

console.log("\n--- Elementos do Set  ---");


numerosUnicos.forEach((numero: number) => {
    console.log(numero);
});

console.log("\n--- Elementos do Set Ordenados ---");

let numerosOrdenados: number[] = [...numerosUnicos];

numerosOrdenados.sort((a, b) => a - b);

numerosOrdenados.forEach((numero: number) => {
    console.log(numero);
});

console.log("\nPrograma finalizado.");