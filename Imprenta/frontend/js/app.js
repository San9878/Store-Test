// manejo de pestañas
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");
    });
});

// modal
const modal = document.getElementById("modalCotizacion");
const btnNueva = document.getElementById("btnNuevaCotizacion");
const btnCancelar = document.getElementById("btnCancelar");
const btnGuardar = document.getElementById("btnGuardar");

btnNueva.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

btnCancelar.addEventListener("click", () => {
    modal.classList.add("hidden");
});

// datos temporales
const tabla = document.getElementById("tablaCotizaciones");

btnGuardar.addEventListener("click", () => {
    const cliente = document.getElementById("cliente").value;
    const total = document.getElementById("total").value;

    if (cliente === "" || total === "") return;

    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td>${cliente}</td>
        <td>activo</td>
        <td>$${total}</td>
    `;

    tabla.appendChild(fila);
    modal.classList.add("hidden");
});
