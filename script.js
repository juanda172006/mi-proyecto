// Validación en tiempo real
document.addEventListener("DOMContentLoaded", () => {
const form = document.getElementById("academicForm");
const inputs = form.querySelectorAll("input, select");

inputs.forEach(input => {
    input.addEventListener("input", () => validarCampo(input));
});

form.addEventListener("submit", e => {
    e.preventDefault();
    let valido = true;
    inputs.forEach(input => {
    if (!validarCampo(input)) {
        valido = false;
    }
    });
    if (valido) {
    alert("✅ Formulario enviado correctamente");
    form.reset();
    } else {
    alert("⚠️ Por favor corrija los errores antes de enviar.");
    }
});
});

function validarCampo(input) {
const errorMsg = input.nextElementSibling;
if (input.checkValidity()) {
    errorMsg.style.display = "none";
    input.style.borderColor = "green";
    return true;
} else {
    errorMsg.style.display = "block";
    input.style.borderColor = "red";
    if (input.validity.valueMissing) {
    errorMsg.textContent = "Este campo es obligatorio";
    } else if (input.validity.patternMismatch) {
    errorMsg.textContent = "Formato inválido";
    } else if (input.validity.typeMismatch) {
    errorMsg.textContent = "Ingrese un dato válido";
    }
    return false;
}
}
