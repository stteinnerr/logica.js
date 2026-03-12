const prompt = require("prompt-sync")(); 
let numero = parseInt(prompt("Digite um número: "));

console.log(`Números pares de 0 até ${numero}:`);
for (let i = 0; i <= numero; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}