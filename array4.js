const prompt = require('prompt-sync')();

const quantidade = parseInt(prompt("quantos elementos deseja cadastrar? "));
const elementos = [];

for (let i = 0; i < quantidade; i++) {
  elementos.push(prompt( `digite um elemento ${i + 1}: `));
}

elementos.push('eletrico');
console.log(elementos);