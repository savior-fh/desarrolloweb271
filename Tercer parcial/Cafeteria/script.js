// Arreglo con los precios de las cuatro bebidas
var precios = [55, 60, 35, 45];

// Función que suma los precios y muestra el resultado
function calcularTotal() {
    var total = 0;

    for (var i = 0; i < precios.length; i++) {
        total = total + precios[i];
    }

    document.getElementById("resultado").textContent =
        "El importe total de los cuatro productos es: $" + total.toFixed(2);
}
