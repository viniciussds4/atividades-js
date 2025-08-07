//Pilha

import ler = require("readline-sync");
import { Stack } from "./stackMetodos";

const pilha = new Stack<string>();
let continua = true
do {
  console.log("--------- Pilha de livros ---------");
  console.log("---- 1 - Adicionar livro ---------------");
  console.log("---- 2 - Listar todos os livros --------");
  console.log("---- 3 - retirar livro -----------------");
  console.log("---- 4 - Sair --------------------------");
  let opcao = ler.questionInt(" -> ");
  switch (opcao) {
    case 1:
      pilha.push(ler.question("Nome: "));
      console.log("\nLivro adicionado\n")
      break;

    case 2:
      pilha.printStack();
      break;

    case 3:
      pilha.pop();
      console.log("\nUm livro foi retirado\n");
      break;
    case 4:
      console.log("Programa finalizado");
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
