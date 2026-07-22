const prompt = require('prompt-sync')();

const frutas = ["maça" , "banana" , "uva" , "laranja", "pitaya" ];

console.log(frutas[0]);
console.log(frutas[1]);
console.log(frutas[2]);
console.log(frutas[3]);
console.log(frutas[4]);
console.log(frutas[5])

frutas[0] = "Maça";
frutas[1] = "banana";
frutas[2] = "uva";
frutas[3] = "laranja";
frutas[4] = "pitaya";


console.log("\nMinha lista de frutas:");
for (let i = 0; i < frutas.length; i++) {
  console.log(`Item ${i + 1}: ${frutas[i]}`);
}