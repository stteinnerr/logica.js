let saldo = 0;
let continuar = true;

function depositar(valor) {
    if (!isNaN(valor) && valor > 0) {
        saldo += valor;
        alert(`Depósito de R$ ${valor.toFixed(2)} realizado com sucesso!`);
    } else {
        alert("Operação falhou: Digite um número positivo válido.");
    }
}

function sacar(valor) {
    if (isNaN(valor) || valor <= 0) {
        alert("Erro: Valor de saque inválido.");
    } else if (valor > saldo) {
        alert("Erro: Saldo insuficiente.");
    } else {
        saldo -= valor;
        alert(`Saque de R$ ${valor.toFixed(2)} realizado com sucesso!`);
    }
}

while (continuar) {
    let opcao = prompt(
        "--- MENU BANCÁRIO ---\n" +
        "1. Depósito\n" +
        "2. Saque\n" +
        "3. Ver Saldo\n" +
        "4. Sair"
    );

    // Se o usuário clicar em "Cancelar" ou "Sair"
    if (opcao === null || opcao === "4") {
        alert("Obrigado por utilizar nosso banco!");
        continuar = false;
        break;
    }

    switch (opcao) {
        case "1":
            depositar(parseFloat(prompt("Digite o valor para depósito:")));
            break;
        case "2":
            sacar(parseFloat(prompt("Digite o valor para saque:")));
            break;
        case "3":
            alert(`Seu saldo atual é: R$ ${saldo.toFixed(2)}`);
            break;
        default:
            alert("Opção inválida.");
    }
}