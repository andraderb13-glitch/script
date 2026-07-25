let valorProduto = prompt("Digite o valor do produto (ex: 100.00):");
let desconto = prompt("Digite o valor do desconto em porcentagem (ex: 10):");
let valorDesconto = (desconto / 100) * valorProduto;
let valorFinal = valorProduto - valorDesconto;
alert(`O valor final do produto é: R$ ${valorFinal.toFixed(2)}`);

let pesoinput = prompt("Digite o seu peso em kg (ex: 70):");
let alturaInput = prompt("Digite a sua altura em metros (ex: 1.75):");

let peso = parseFloat(pesoinput);
let altura = parseFloat(alturaInput);
let imc = peso / (altura * altura);

let classificacao;
if (imc < 18.5) {
  classificacao = "Abaixo do peso"; 
} else if (imc >= 18.5 && imc < 24.9) {
    classificacao = "Peso normal";  
} else if (imc >= 25 && imc < 29.9) {
    classificacao = "Sobrepeso";        
} else if (imc >= 30 && imc < 34.9) {
    classificacao = "Obesidade grau 1";
} else if (imc >= 35 && imc < 39.9) {
    classificacao = "Obesidade grau 2";
} else if (imc >= 39.9) {
    classificacao = "Obesidade grau 3, procure ajuda médica imediatamente.";
}
alert(`O seu IMC é: ${imc.toFixed(2)} + e a sua classificação é: ${classificacao}`);

let numeroInput = prompt("Digite um número inteiro:");
let numero = parseInt(numeroInput);
let características = []; 
if (numero % 2 === 0) { 
    características.push("par");
} 
if (numero>0 && numero % 3 === 0) {
    características.push("múltiplo de 3");
}
if (numero>0 && numero % 5 === 0) {
    características.push("múltiplo de 5");
}

if (características.length === 0) {
    alert(`O número ${numero} não é par, nem múltiplo de 3 e nem múltiplo de 5.`);
} else {
    alert(`O número ${numero} é: ${características.join(", ")}.`);
}

let palavra = prompt("Digite uma palavra:");
let totalLetras = palavra.length;
let palavraInvertida = palavra.split("").reverse().join("");
alert(`A palavra "${palavra}" tem ${totalLetras} letras e invertida fica: "${palavraInvertida}".`);