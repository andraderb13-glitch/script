let valor = Number(prompt("insira um valor: "));
let numeroparcelas = Number(prompt("insira o número de parcelas: "));
let juros = Number(prompt("insira a taxa de juros: "));

let valorTotal = valor * (1 + (juros / 100));
let valorParcela = valorTotal / numeroparcelas; 

if (juros > 5 / 100) {
    alert(`A taxa mínima de juros é de 5% ao mês, 
        o valor total a ser pago será de: R$ ${valorTotal.toFixed(2)} 
    e o valor de cada parcela será de: R$ ${valorParcela.toFixed(2)}.`);
}