function calcularPerdida() {
    let entregada = document.getElementById("entregada").value;
    let consumida = document.getElementById("consumida").value;
    let alerta = document.getElementById("alerta");

    let perdida = ((entregada - consumida) / entregada) * 100;

    alerta.classList.remove("oculto", "alerta-roja", "alerta-verde");

    if (perdida > 15) {
        alerta.classList.add("alerta-roja");
        alerta.innerHTML = "Revisión Prioritaria<br>Pérdida: " + perdida.toFixed(2) + "%";
    } else {
        alerta.classList.add("alerta-verde");
        alerta.innerHTML = "Normal<br>Pérdida: " + perdida.toFixed(2) + "%";
    }
}
