// Definindo o objeto "carro" com vários dados
const carro = {
    marca: "Toyota",
    modelo: "Corolla",
    ano: 2022,
    cor: "Prata",
    placa: "XYZ-1234",
    quilometragem: 15000,
    tipo_combustivel: "Gasolina",
    potencia: 169,  // em cavalos
    transmissao: "Automática",
    valor: 120000  // valor aproximado
};

// Exibindo os dados separadamente em uma lista
const dadosCarro = [
    `Marca: ${carro.marca}`,
    `Modelo: ${carro.modelo}`,
    `Ano: ${carro.ano}`,
    `Cor: ${carro.cor}`,
    `Placa: ${carro.placa}`,
    `Quilometragem: ${carro.quilometragem} km`,
    `Tipo de Combustível: ${carro.tipo_combustivel}`,
    `Potência: ${carro.potencia} CV`,
    `Transmissão: ${carro.transmissao}`,
    `Valor: R$${carro.valor.toLocaleString()}`
];

// Exibindo os dados na tela
dadosCarro.forEach(dado => {
    console.log(dado);
});