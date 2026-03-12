// Importa a biblioteca para ler entradas no terminal
const prompt = require('prompt-sync')();

const somar = (a, b) => a + b;
const subtrair = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => {
    if (b === 0) return "Erro: Divisão por zero!";
    return a / b;
};

function obterNumero(mensagem) {
    let num = parseFloat(prompt(mensagem));
    while (isNaN(num)) {
        // Corrigido de 'pront' para console.log
        console.log("Por favor, digite um número válido.");
        num = parseFloat(prompt(mensagem));
    }
    return num;
}

let continuar = true;

while (continuar) {
    let opcao = prompt(
        "--- CALCULADORA ---\n" +
        "1. Somar (+)\n" +
        "2. Subtrair (-)\n" +
        "3. Multiplicar (*)\n" +
        "4. Dividir (/)\n" +
        "5. Sair\n" +
        "Escolha uma operação: "
    );

    if (opcao === null || opcao === "5") {
        console.log("Encerrando calculadora...");
        continuar = false;
        break;
    }

    if (["1", "2", "3", "4"].includes(opcao)) {
        let n1 = obterNumero("Digite o primeiro número: ");
        let n2 = obterNumero("Digite o segundo número: ");
        let resultado;

        switch (opcao) {
            case "1":
                resultado = somar(n1, n2);
                console.log(`Resultado: ${n1} + ${n2} = ${resultado}`);
                break;
            case "2":
                resultado = subtrair(n1, n2);
                console.log(`Resultado: ${n1} - ${n2} = ${resultado}`);
                break;
            case "3":
                resultado = multiplicar(n1, n2);
                console.log(`Resultado: ${n1} * ${n2} = ${resultado}`);
                break;
            case "4":
                resultado = dividir(n1, n2);
                console.log(`Resultado: ${resultado}`);
                break;
        }
    } else {
        console.log("Opção inválida! Escolha entre 1 e 5.");
    }
}