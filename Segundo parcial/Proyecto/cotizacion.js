
// PRECIOS DE LOS SERVICIOS JURIDICOS

const precios = {
    familiar: 500,
    civil: 600,
    laboral: 500,
    penal: 800,
    documentos: 750,
    contratos: 1200,
    convenios: 1000,
    especializada: 1500
};

// Costos de características adicionales
const extras = {
    urgente: 300,
    documentos: 200
};

// Formato de moneda
function moneda(cantidad) {
    return cantidad.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });
}

// Calcular cada servicio
function calcularServicio(numero) {

    const servicio = document.getElementById("servicio" + numero);
    const cantidad = document.getElementById("cantidad" + numero);

    const precio = Number(servicio.value) || 0;
    const unidades = Number(cantidad.value) || 0;

    let costoExtra = 0;

    document.querySelectorAll(
        'input[name="extra' + numero + '"]:checked'
    ).forEach(function(checkbox) {
        costoExtra += extras[checkbox.value] || 0;
    });

    const importe = (precio + costoExtra) * unidades;

    document.getElementById("precio" + numero).textContent =
        moneda(precio + costoExtra);

    document.getElementById("importe" + numero).textContent =
        moneda(importe);

    return importe;
}

// Calcular el total
function calcularTotal() {

    const total1 = calcularServicio(1);
    const total2 = calcularServicio(2);

    const total = total1 + total2;

    document.getElementById("total").textContent = moneda(total);
}


// Habilitar o bloquear los campos del Servicio 1

function habilitarServicio1() {

    const servicio = document.getElementById("servicio1");
    const descripcion = document.getElementById("descripcion1");
    const cantidad = document.getElementById("cantidad1");

    const extras = document.querySelectorAll(
        'input[name="extra1"]'
    );

    // Comprobar si se seleccionó un servicio

    const seleccionado = servicio.value !== "";

    // Habilitar o bloquear los campos

    descripcion.disabled = !seleccionado;
    cantidad.disabled = !seleccionado;

    extras.forEach(function(checkbox) {
        checkbox.disabled = !seleccionado;
    });

    // Si se elimina la selección, limpiar los campos

    if (!seleccionado) {

        descripcion.value = "";
        cantidad.value = 1;

        extras.forEach(function(checkbox) {
            checkbox.checked = false;
        });
    }


// Habilitar o bloquear los campos del Servicio 2

function habilitarServicio2() {

    const servicio = document.getElementById("servicio2");
    const descripcion = document.getElementById("descripcion2");
    const cantidad = document.getElementById("cantidad2");

    const extras = document.querySelectorAll(
        'input[name="extra2"]'
    );

    // Comprobar si se seleccionó un servicio

    const seleccionado = servicio.value !== "";

    // Habilitar o bloquear los campos

    descripcion.disabled = !seleccionado;
    cantidad.disabled = !seleccionado;

    extras.forEach(function(checkbox) {
        checkbox.disabled = !seleccionado;
    });

    // Si se elimina la selección, limpiar los campos

    if (!seleccionado) {

        descripcion.value = "";
        cantidad.value = 1;

        extras.forEach(function(checkbox) {
            checkbox.checked = false;
        });
    }

    calcularTotal();
}

// Detectar cambios en el selector del Servicio 2

document.getElementById("servicio2").addEventListener(
    "change", habilitarServicio2
);

// Bloquear los campos al iniciar la página

habilitarServicio2();


    calcularTotal();
}

// Detectar cambios en el selector del Servicio 1

document.getElementById("servicio1").addEventListener(
    "change", habilitarServicio1
);

// Bloquear los campos al iniciar la página

habilitarServicio1();

// Detectar cambios en los campos
document.getElementById("formCotizacion").addEventListener(
    "input", calcularTotal
);

document.getElementById("formCotizacion").addEventListener(
    "change", calcularTotal
);

// Validar y enviar cotización
document.getElementById("formCotizacion").addEventListener(
    "submit", function(event) {

        event.preventDefault();

        const errores = document.getElementById("errores");
        const confirmacion = document.getElementById("confirmacion");

        errores.innerHTML = "";
        confirmacion.innerHTML = "";

        let mensajes = [];

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo");
        const telefono = document.getElementById("telefono").value.trim();

        // Validar datos del cliente

        if (nombre === "") {
            mensajes.push("Ingresa tu nombre completo.");
        }

        if (correo.value.trim() === "" || !correo.validity.valid) {
            mensajes.push("Ingresa un correo electrónico válido.");
        }

        if (!/^\d{10}$/.test(telefono)) {
            mensajes.push("El teléfono debe contener exactamente 10 dígitos.");
        }

        
// Validar los servicios seleccionados

let serviciosSeleccionados = 0;

for (let i = 1; i <= 2; i++) {

    const servicio = document.getElementById("servicio" + i);
    const descripcion = document.getElementById("descripcion" + i).value.trim();
    const cantidad = Number(document.getElementById("cantidad" + i).value);

    // Solo validar si se seleccionó un servicio

    if (servicio.value !== "") {

        serviciosSeleccionados++;

        if (descripcion === "") {
            mensajes.push("Describe el servicio " + i + ".");
        }

        if (!Number.isInteger(cantidad) || cantidad < 1) {
            mensajes.push("La cantidad del servicio " + i + " debe ser mayor que cero.");
        }
    }
}

// Verificar que se haya seleccionado al menos un servicio

if (serviciosSeleccionados === 0) {
    mensajes.push("Selecciona al menos un servicio para realizar la cotización.");
}

        // Mostrar errores

        if (mensajes.length > 0) {

            errores.innerHTML =
                "<strong>Corrige los siguientes errores:</strong><ul>" +
                mensajes.map(function(mensaje) {
                    return "<li>" + mensaje + "</li>";
                }).join("") +
                "</ul>";

            return;
        }

        // Mostrar confirmación

        confirmacion.innerHTML =
            "<strong>¡Cotización enviada correctamente!</strong><br>" +
            "Gracias, " + nombre +
            ". El total de tu cotización es: " +
            document.getElementById("total").textContent;

    }
);

// Limpiar mensajes al reiniciar el formulario
document.getElementById("formCotizacion").addEventListener(
    "reset", function() {

        document.getElementById("errores").innerHTML = "";
        document.getElementById("confirmacion").innerHTML = "";

        setTimeout(function() {
            calcularTotal();
        }, 0);
    }
);

// Calcular valores iniciales
calcularTotal();
