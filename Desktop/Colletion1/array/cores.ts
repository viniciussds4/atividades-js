//Colletion Array ex. 1

import ler = require("readline-sync");


const cores: string[] = []; 

console.log("Por favor, digite 5 cores:");


for (let i: number = 0; i < 5; i++) {
    
    let corDigitada: string = ler.question(`Digite a ${i + 1}a cor: `);
    
 
    cores.push(corDigitada); 
}

console.log("\n--- Cores Adicionadas (Ordem de Entrada) ---");


cores.forEach((cor: string) => {
    console.log(cor);
});

console.log("\n--- Cores Ordenadas em Ordem Crescente ---");


cores.sort(); 


cores.forEach((cor: string) => {
    console.log(cor);
});

console.log("\nPrograma finalizado.");