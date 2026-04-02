// Objeto com preços (substitui o switch)
const precos = {
    gasolina: 6.69,
    etanol: 5.80,
    diesel: 6.20
};

// 🔹 Arrow Function para calcular
const calcularAbastecimento = (preco, litros) => preco * litros;

// 🔹 Arrow Function principal
const atualizarValor = () => {
    const tipo = document.getElementById("combustivel").value;
    const litrosInput = document.getElementById("litros").value;
    const resultado = document.getElementById("resultado");

    const litros = parseFloat(litrosInput);

    // Validações
    if (!tipo) {
        alert("Selecione um tipo de combustível!");
        return;
    }

    if (!litrosInput) {
        alert("Digite a quantidade de litros!");
        return;
    }

    if (isNaN(litros)) {
        alert("Digite um número válido!");
        return;
    }

    if (litros <= 0) {
        alert("O valor deve ser maior que zero!");
        return;
    }


    const preco = precos[tipo];
    const total = calcularAbastecimento(preco, litros);

    // Formatação em moeda
    resultado.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};


document.getElementById("btnCalcular")
    .addEventListener("click", atualizarValor);

document.getElementById("litros")
    .addEventListener("input", atualizarValor);

document.getElementById("combustivel")
    .addEventListener("change", atualizarValor);

// Impedir envio com Enter 
document.getElementById("formCombustivel")
    .addEventListener("submit", (e) => e.preventDefault());