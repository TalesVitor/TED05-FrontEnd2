let n = parseInt(prompt("Quantos números deseja digitar?"));
let numeros = [];
let soma = 0;

for (let i = 0; i < n; i++) {
    let numero = parseFloat(prompt(`Digite o ${i + 1}º número:`));
    numeros.push(numero);
    soma += numero;
}

let menor = Math.min(...numeros);
let maior = Math.max(...numeros);

console.log(`Menor número: ${menor}`);
console.log(`Maior número: ${maior}`);
console.log(`Soma dos números: ${soma}`);
