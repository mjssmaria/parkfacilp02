function calcular() {
    const veiculo = document.getElementById("veiculo").value;
    const horas = Number(document.getElementById("horas").value);
    const mensalista = document.getElementById("mensalista").checked;
    const resultado = document.getElementById("resultado");

    // Validação
    if (horas <= 0 || isNaN(horas)) {
        resultado.style.display = "block";
        resultado.innerHTML = "Informe um número válido de horas.";
        return;
    }

    let valor = 0;

    if (veiculo === "carro") {
        if (horas <= 2) {
            valor = 10;
        } else {
            valor = 10 + (horas - 2) * 3;
        }
    }

    if (veiculo === "moto") {
        if (horas <= 2) {
            valor = 8;
        } else {
            valor = 8 + (horas - 2) * 2;
        }
    }

    // Desconto de mensalista
    if (mensalista) {
        valor = valor * 0.9;
    }

    resultado.style.display = "block";
    resultado.innerHTML = `Valor total: R$ ${valor.toFixed(2)}`;
}
