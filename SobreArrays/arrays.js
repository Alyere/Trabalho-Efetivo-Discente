// 1. array com 5 nomes e exiba o terceiro nome no console

let nomes = ["João", "Maria", "Pedro", "Ana", "Luiz"];
console.log("--- Exercício 1 ---");
console.log("Array original de nomes:", nomes);
console.log("Terceiro nome (índice 2):", nomes[2]); 

// 2. um nome ao final e um no início do array

console.log("--- Exercício 2 ---");
nomes.push("Fernanda");
console.log("Array após adicionar 'Fernanda' ao final:", nomes);

nomes.unshift("Carlos"); 
console.log("Array após adicionar 'Carlos' ao início:", nomes);
console.log("\n");

// 3. Removndo o último nome e exiba o array atualizado

console.log("--- Exercício 3 ---");
let ultimoNomeRemovido = nomes.pop();
console.log("Último nome removido:", ultimoNomeRemovido);
console.log("Array após remover o último nome:", nomes);
console.log("\n");

// 4. map() para criar um novo array dobrando os valores de [2, 4, 6, 8]

console.log("--- Exercício 4 ---");
let numerosOriginais = [2, 4, 6, 8];
let numerosDobrados = numerosOriginais.map(numero => numero * 2);
console.log("Array original de números para map():", numerosOriginais);
console.log("Array de números dobrados (usando map()):", numerosDobrados); 
console.log("\n");

// 5.  filter() para criar um novo array apenas com números maiores que 5 em [1, 3, 5, 7, 9].
console.log("--- Exercício 5 ---");
let numerosParaFiltrar = [1, 3, 5, 7, 9];
let numerosMaioresQueCinco = numerosParaFiltrar.filter(numero => numero > 5);
console.log("Array original de números para filter():", numerosParaFiltrar);
console.log("Array de números maiores que 5 (usando filter()):", numerosMaioresQueCinco); 