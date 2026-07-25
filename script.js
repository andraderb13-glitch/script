const primeiroNome = "Rodrigoo";
const segundoNome = "Batista";
const terceiroNome = "de Andrade";

const templateString = `Meu nome completo é: ${primeiroNome} ${segundoNome} ${terceiroNome}.`;
console.log(templateString);

const num1 = 1996;
const num2 = 2026;
const idade = num2 - num1;
const templateStringIdade = `Eu nasci em ${num1} e terei ${idade} anos, após o mês de Setembro.`;
console.log(templateStringIdade);

const valor1 = 50;
const valor2 = 10 * (valor1 / 100);
const templateStringValor = `O valor de cortes de cabelo com desconto de 10% de ${valor1} é: ${valor1 - valor2}.`;
console.log(templateStringValor);

function verificarParidade(numero) {
  if (numero % 2 === 0) {
    console.log(`O número ${numero} é par.`);
  } else {
    console.log(`O número ${numero} é ímpar.`);
  }
}
