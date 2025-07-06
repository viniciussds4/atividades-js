//Laçõ While ex. 03

const leia = require("readline-sync");

let continuar = true; 
let idade = 0;
let idadeMenor = 0;
let idadeMaior = 0;


while (idade >= 0) {
idade = leia.questionInt("Digite idade: ");
//console.log("Digite uma nova idade");
//continuar = leia.keyInYNStrict("\nDeseja continuar: ");
  if (idade <= 21){
    idadeMenor++;
  }  
  else if(idade >= 50){
    idadeMaior++;
    
  }
  else {
  //continuar = leia.question("").toLowerCase();
  //console.log("FIM");
 }//continuar = leia.keyInYNStrict("\nDeseja continuar: ");
 //console.log("");
 //break;
}continuar = leia.keyInYNStrict("\nDeseja continuar: ");
console.log("");

console.log("--- Resultados Finais ---");
console.log("Total de pessoas menores de 21 anos: " + idadeMenor);
console.log("Total de pessoas maiores de 50 anos: " + idadeMaior);