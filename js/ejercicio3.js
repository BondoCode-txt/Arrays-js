// Cada producto debe tener nombre, precio y cantidad.
let productos = [];

// Referencias a los elementos del DOM.
let formulario = document.getElementById("formulario");
let inputProducto = document.getElementById("producto");
let inputPrecio = document.getElementById("precio");
let inputCantidad = document.getElementById("cantidad");
let tabla = document.getElementById("tabla");
let totalElemento = document.getElementById("total");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = inputProducto.value.trim();
    let precio = parseFloat(inputPrecio.value);
    let cantidad = parseInt(inputCantidad.value, 10);

    // Valida que el nombre no esté vacío.
    if (nombre === "") {
        alert("Ingrese el nombre del producto.");
        return;
    }

    // Valida que el precio no sea nulo y mayor o igual a cero.
    if (isNaN(precio) || precio < 0) {
        alert("Ingrese un precio válido mayor o igual a 0.");
        return;
    }

    // Valida que la cantidad no sea nula y mayor que cero.
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Ingrese una cantidad válida mayor que 0.");
        return;
    }

    // Agrega el producto al arreglo y limpia los campos.
    productos.push({
        nombre: nombre,
        precio: precio,
        cantidad: cantidad
    });

    inputProducto.value = "";
    inputPrecio.value = "";
    inputCantidad.value = "";
    inputProducto.focus();

    // Actualiza la tabla y los resultados.
    mostrarInventario();
});

function mostrarInventario() {
    tabla.innerHTML = "";
    let totalInventario = 0;

    // Calcula cada subtotal (precio * cantidad) y el valor total del inventario.
    for (let i = 0; i < productos.length; i++) {
        let item = productos[i];
        let subtotal = item.precio * item.cantidad;
        totalInventario += subtotal;

        tabla.innerHTML += `
            <tr>
                <td>${item.nombre}</td>
                <td>${item.precio.toFixed(2)}</td>
                <td>${item.cantidad}</td>
                <td>${subtotal.toFixed(2)}</td>
            </tr>
        `;
    }

    totalElemento.textContent = `Valor total del inventario: ${totalInventario.toFixed(2)}`;
}