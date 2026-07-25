
function multiplicarPeloIndex(lista) {
    let novoArray = [];
    for (let i = 0; i < lista.length; i++) {
        novoArray.push(lista[i] * i);
    }
    return novoArray;
}
const botao = document.getElementById("btnCalcular");
const campoInput = document.getElementById("inputNumeros");
const paragrafoResultado = document.getElementById("resultadoTexto");

botao.addEventListener("click", function() {
    const textoDigitado = campoInput.value;
    const numeros = textoDigitado.split(",").map(num => Number(num.trim()));
   
    const resultadoArray = multiplicarPeloIndex(numeros);
    
    paragrafoResultado.innerText = `[${resultadoArray.join(", ")}]`;
});

function inverterPalavras(lista) {
    let novoArray = [];
    
    for (let i = lista.length - 1; i >= 0; i--) {
        novoArray.push(lista[i]);
    }
    return novoArray;
}

const botaoInverter = document.getElementById("btnInverter");
const campoInputPalavras = document.getElementById("inputPalavras");
const paragrafoResultadoInvertido = document.getElementById("resultadoInvertidoTexto");

botaoInverter.addEventListener("click", function() {
    const textoDigitado = campoInputPalavras.value;
    const palavras = textoDigitado.split(",").map(palavra => palavra.trim());
    const resultadoArray = inverterPalavras(palavras);
    paragrafoResultadoInvertido.innerText = `[${resultadoArray.join(", ")}]`;
});

function classificarNumeros(lista) {
    let novoArray = [];
    
    for (let i = 0; i < lista.length; i++) {
        let numero = lista[i];
        
        if (numero % 5 === 0 && numero !== 0) {
            novoArray.push("xazam");
        } 
        else if (numero % 2 === 0) {
            novoArray.push("par");
        } 
        else {
            novoArray.push("impar");
        }
    }
  
 return novoArray;   
}
  const botaoClassificar = document.getElementById("btnClassificar");
    const campoInputClassificar = document.getElementById("inputClassificar");
    const paragrafoResultadoClassificar = document.getElementById("resultadoClassificarTexto");
    
    botaoClassificar.addEventListener("click", function() {
        const textoDigitado = campoInputClassificar.value;
        const numeros = textoDigitado.split(",").map(num => Number(num.trim()));
        const resultadoArray = classificarNumeros(numeros);
        paragrafoResultadoClassificar.innerText = `[${resultadoArray.join(", ")}]`;
    });  

function somarNumeros(lista) {
    let soma = 0;
    for (let i = 0; i < lista.length; i++) {
        soma += lista[i];
    }
    return soma;
}
const botaoSomar = document.getElementById("btnSomar");
const campoInputSomar = document.getElementById("inputSomar");
const paragrafoResultadoSomar = document.getElementById("resultadoSomarTexto");

botaoSomar.addEventListener("click", function() {
    const textoDigitado = campoInputSomar.value;
    const numeros = textoDigitado.split(",").map(num => Number(num.trim()));
    const resultado = somarNumeros(numeros);
    paragrafoResultadoSomar.innerText = `[${resultado}]`;
}); 