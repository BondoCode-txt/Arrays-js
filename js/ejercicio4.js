// 1. Arreglo con mínimo ocho nombres de estudiantes.
let estudiantes = [
    "Ana María",
    "Carlos",
    "Daniela",
    "Esteban",
    "Fernanda",
    "Gabriel",
    "Valentina",
    "Sebastián"
];

// Referencias a los elementos del DOM.
let formulario = document.getElementById("formulario");
let inputBuscar = document.getElementById("buscarNombre");
let resultado = document.getElementById("resultado");
let lista = document.getElementById("lista");

// 2. Mostrar todos los nombres en una lista HTML.
function mostrarEstudiantes() {
    lista.innerHTML = "";

    for (let i = 0; i < estudiantes.length; i++) {
        lista.innerHTML += `<li>${estudiantes[i]}</li>`;
    }
}

// 3, 4, 5, 6 y 7. Buscar estudiante validando vacío, sin importar mayúsculas/minúsculas y usando find().
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let textoBuscado = inputBuscar.value.trim().toLowerCase();

    // 7. Validar que el campo de búsqueda no esté vacío.
    if (textoBuscado === "") {
        alert("Ingrese un nombre para buscar.");
        inputBuscar.focus();
        return;
    }

    // 5. Utilizar find() y toLowerCase() / includes() para localizar al estudiante.
    let estudianteEncontrado = estudiantes.find(function(estudiante) {
        return estudiante.toLowerCase().includes(textoBuscado);
    });

    // 6. Mostrar un mensaje si está registrado o si no se encuentra.
    if (estudianteEncontrado) {
        resultado.textContent = `Estudiante encontrado: ${estudianteEncontrado}`;
    } else {
        resultado.textContent = `No se encontró ningún estudiante con "${inputBuscar.value.trim()}".`;
    }
});

// Cargar la lista inicial al abrir la página.
mostrarEstudiantes();