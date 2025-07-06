//

const leia = require("readline-sync");

let numero = 0;
let somaMultiplo3 = 0;
let contadorMultiplo = 0;

console.log("Digite numeros inteiros. Digite 0 (zero) para finalizar.");

do {
  
  numero = leia.questionInt("Digite um numero: ");

  //

  if (numero !== 0) { //Garantir que zero não seja contado como número válido

    if (numero % 3 == 0){ //verificar se númeroo é múltiplo de 3.
      somaMultiplo3 += numero;
      contadorMultiplo++; //Incrementa valor
    }
    
  }

} while (numero !== 0)
  let media = 0;
  if (contadorMultiplo > 0){
    media = somaMultiplo3 / contadorMultiplo;
    console.log(`\nA média de números múltiplos de 3 é: ${media.toFixed(2)}`)
  } else {
    
  }

console.log("Programa finalizado.");