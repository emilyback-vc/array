const prompt = require('prompt-sync')();


const quantidade = parseInt(prompt("digite um numero:  "));


const numeros = []

for (let i = 0; i < quantidade; i++) {
  numeros.push(prompt( `digite um numero ${i + 1}: `));
}

console.log(numeros.length);