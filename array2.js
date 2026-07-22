const prompt = require('prompt-sync')();

const quantidade = parseInt(prompt("quantos numeros deseja cadastrar? "));

const cores = ["rosa" , "roxo" , "preto" , "azul" , "verde"];

console.log(cores[0]);
console.log(cores[1]);
console.log(cores[2]);
console.log(cores[3]);
console.log(cores[4]);
console.log(cores[5]);

cores[0] = "rosa";
cores[1] = "roxo";
cores[2] = "preto";
cores[3] = "azul";
cores[4] = "verde";


for (let i = 0; i < quantidade; i++) {
  cores.push(prompt( `digite a cor ${i + 1}: `));
}

console.log(cores[0]);
console.log(cores[cores.length - 1 ]);

