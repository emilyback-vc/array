const prompt = require('prompt-sync')();

const quantidade = parseInt(prompt("quantos numeros deseja cadastrar?  "));

const numero = [];

let soma = 0;

for (let i = 0; i < quantidade; i++){
    numero.push(parseInt(prompt(`digite o numero ${i + 1} :`)));
    soma = soma + numero[i];
}
console.log(soma);