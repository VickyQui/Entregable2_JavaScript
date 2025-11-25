// 🚀 Simulador de Préstamo – DOM + Eventos + Storage

const TASA_INTERES = 0.20; // 20% anual
const opcionesCuotas = [6, 12, 24, 36];

let simulaciones = JSON.parse(localStorage.getItem("simulaciones")) || [];

// ---- CÁLCULO DE CUOTA ----
function calcularCuota(monto, cuotas) {
    const interesTotal = monto * TASA_INTERES;
    const montoFinal = monto + interesTotal;
    return (montoFinal / cuotas).toFixed(2);
}

// ---- MOSTRAR RESULTADO ----
function mostrarResultado(nombre, monto, cuotas, cuotaMensual) {
    const resultadoDiv = document.getElementById("resultado");

    resultadoDiv.innerHTML = `
        <div class="result-item">
            <strong>${nombre}</strong><br>
            Monto: $${monto}<br>
            Cuotas: ${cuotas}<br>
            Cuota mensual: $${cuotaMensual}<br>
            Tasa de interés: 20%
        </div>
        <p>Si deseas avanzar con el préstamo, contactá a Recursos Humanos.</p>
    `;

    document.getElementById("resultado-section").style.display = "block";
}

// ---- GUARDAR Y MOSTRAR HISTORIAL ----
function actualizarHistorial() {
    const contenedor = document.getElementById("historial");

    if (simulaciones.length === 0) {
        contenedor.innerHTML = "<p>No hay simulaciones guardadas.</p>";
        return;
    }

    contenedor.innerHTML = simulaciones.map(sim =>
        `<div class="result-item">
            <strong>${sim.nombre}</strong> - $${sim.monto} - ${sim.cuotas} cuotas<br>
            Cuota mensual: $${sim.cuota}
        </div>`
    ).join("");
}

actualizarHistorial();

// ---- EVENTO FORMULARIO ----
document.getElementById("form-simulador").addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const sueldo = parseFloat(document.getElementById("sueldo").value);
    const monto = parseFloat(document.getElementById("monto").value);
    const cuotas = parseInt(document.getElementById("cuotas").value);

    // Validación de sueldo mínimo
    if (sueldo < 200000) {
        mostrarResultado(nombre, monto, cuotas, "NO APTO");
        return;
    }

    const cuotaMensual = calcularCuota(monto, cuotas);

    // Guardar simulación
    simulaciones.push({
        nombre,
        sueldo,
        monto,
        cuotas,
        cuota: cuotaMensual
    });

    localStorage.setItem("simulaciones", JSON.stringify(simulaciones));

    mostrarResultado(nombre, monto, cuotas, cuotaMensual);
    actualizarHistorial();

    this.reset();
});

// ---- BORRAR HISTORIAL ----
document.getElementById("borrarHistorial").addEventListener("click", function () {
    simulaciones = [];
    localStorage.removeItem("simulaciones");
    actualizarHistorial();
});
