
// Arreglo de productos
const productos = [
    {
        id: 1,
        nombre: "Laptop",
        descripcion: "Laptop para trabajo y estudio",
        precio: 12500,
        imagen: "https://placehold.co/300x200?text=Laptop"
    },
    {
        id: 2,
        nombre: "Audífonos",
        descripcion: "Audífonos inalámbricos",
        precio: 850,
        imagen: "https://placehold.co/300x200?text=Audifonos"
    },
    {
        id: 3,
        nombre: "Smartphone",
        descripcion: "Teléfono inteligente",
        precio: 6500,
        imagen: "https://placehold.co/300x200?text=Smartphone"
    },
    {
        id: 4,
        nombre: "Teclado",
        descripcion: "Teclado mecánico",
        precio: 1200,
        imagen: "https://placehold.co/300x200?text=Teclado"
    }
];

// Arreglo del carrito
let carrito = [];

// Mostrar productos
function mostrarProductos() {

    let contenido = "";

    productos.forEach(producto => {

        contenido += `
            <div class="producto">
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <p><strong>$${producto.precio.toFixed(2)}</strong></p>
                <button onclick="agregarCarrito(${producto.id})">
                    Agregar al carrito
                </button>
            </div>
        `;

    });

    document.getElementById("lista-productos").innerHTML = contenido;
}

// Agregar producto al carrito
function agregarCarrito(id) {

    let producto = productos.find(p => p.id === id);

    carrito.push(producto);

    mostrarCarrito();
}

// Mostrar carrito
function mostrarCarrito() {

    let contenido = "";
    let total = 0;

    carrito.forEach((producto, indice) => {

        contenido += `
            <div class="item-carrito">
                ${producto.nombre} - $${producto.precio.toFixed(2)}
                <button onclick="eliminarProducto(${indice})">
                    Eliminar
                </button>
            </div>
        `;

        total += producto.precio;

    });

    document.getElementById("lista-carrito").innerHTML =
        contenido || "<p>Tu carrito está vacío.</p>";

    document.getElementById("total").textContent =
        "Total: $" + total.toFixed(2);
}

// Eliminar producto
function eliminarProducto(indice) {

    carrito.splice(indice, 1);

    mostrarCarrito();
}

// Ejecutar función inicial
mostrarProductos();
