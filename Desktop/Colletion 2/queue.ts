// Fila

import ler = require("readline-sync");
import { Queue } from "./queueMetodos";

const fila = new Queue<string>();
let continua = true


do {
  console.log("--------- Fila de atendimento ---------");
  console.log("---- 1 - Adicionar cliente ---------------");
  console.log("---- 2 - Listar todos os clientes --------");
  console.log("---- 3 - Chamar cliente ------------------");
  console.log("---- 4 - Sair ----------------------------");
  let opcao = ler.questionInt(" -> ");
  switch (opcao) {
    case 1:
      fila.enqueue(ler.question("Nome: "));
      console.log("\nCliente adicionado\n")
      break;

    case 2:
      fila.printQueue();
      break;

    case 3:
      fila.dequeue();
      console.log("Cliente atendido");
      break;
    case 4:
      console.log("Encerrando programa...");
      continua = false;
      break;
    default:
      console.log("Opção inválida");
  }
  if(continua){
  let resposta = ler.question("Digite 's' para continuar: ");
  if (resposta !== "s"){

  }
}
} while (continua);{
    

}