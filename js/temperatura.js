const valor = document.getElementById("valor");
const origen = document.getElementById("origen");
const destino = document.getElementById("destino");
const btnConvertir = document.getElementById("btnConvertir");
const resultado = document.getElementById("resultadoTemperatura");

function validarFormulario() {
    if (
        valor.value !== "" &&
        origen.value !== "" &&
        destino.value !== ""
    ) {
        btnConvertir.disabled = false;
    } else {
        btnConvertir.disabled = true;
    }
}

valor.addEventListener("input", validarFormulario);
origen.addEventListener("change", validarFormulario);
destino.addEventListener("change", validarFormulario);

btnConvertir.addEventListener("click", () => {

    let v = parseFloat(valor.value);
    let o = origen.value;
    let d = destino.value;

    let celsius;

    switch (o) {

        case "C":
            celsius = v;
            break;

        case "F":
            celsius = (v - 32) * 5 / 9;
            break;

        case "K":
            celsius = v - 273.15;
            break;

    }

    let conversion;

    switch (d) {

        case "C":
            conversion = celsius;
            break;

        case "F":
            conversion = (celsius * 9 / 5) + 32;
            break;

        case "K":
            conversion = celsius + 273.15;
            break;

    }

    resultado.innerHTML = `
        <h3>Resultado</h3>
        <p>${v} °${o} = <strong>${conversion.toFixed(2)} °${d}</strong></p>
    `;

});