const prompt = require('prompt-sync')();


const desejos = parseInt(prompt("Falta quantos desejos para conseguir seu personagem? "));
 
for (let i = desejos ; i >= 10 ; i--) {
    console.log(`Faltam ${i} desejos para desbloquear seu personagem!`);
}
if (desejos >= 10){
    console.log("voce pode desbloquear seu personagem! ");
} else {
    (desejos <= 5)
    console.log("voce precisa de mais desejos!");
}

// 1. Meu tema é: Genshin
// 2. Uma lista de opções do tema (para o switch): personagens 
// 3. Uma condição de sim/não do tema (para o if/else): ter um nivel alto
// 4. Algo que se repete no tema (para o for): os desejos


