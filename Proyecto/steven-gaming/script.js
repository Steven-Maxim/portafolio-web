
// ===== CARRITO DE COMPRAS =====

let carrito = [];


// ===== AGREGAR PRODUCTO =====

function agregarAlCarrito(nombre, precio) {

    // Buscar si el producto ya existe

    const productoExistente = carrito.find(
        producto => producto.nombre === nombre
    );


    // Si el producto ya existe

    if (productoExistente) {

        productoExistente.cantidad++;

    } 
    
    // Si es un producto nuevo

    else {

        const producto = {

            nombre: nombre,

            precio: precio,

            cantidad: 1

        };

        carrito.push(producto);

    }


    actualizarCarrito();

}


// ===== ACTUALIZAR CARRITO =====

function actualizarCarrito() {

    const listaCarrito =
        document.getElementById("lista-carrito");

    const totalCarrito =
        document.getElementById("total-carrito");

    const contadorCarrito =
        document.getElementById("contador-carrito");


    // Limpiar la lista

    listaCarrito.innerHTML = "";


    // Si el carrito está vacío

    if (carrito.length === 0) {

        listaCarrito.innerHTML = `
            <p>
                Tu carrito está vacío.
            </p>
        `;

    }


    // Total general

    let total = 0;


    // Cantidad total de productos

    let cantidadTotal = 0;


    // Recorrer productos

    carrito.forEach(function(producto, indice) {


        // Calcular precio del producto

        const precioTotalProducto =
            producto.precio * producto.cantidad;


        // Crear elemento

        const elemento =
            document.createElement("div");


        elemento.innerHTML = `

            <h3>
                ${producto.nombre}
            </h3>


            <p>
                Precio unitario:
                $${producto.precio} COP
            </p>


            <p>
                Cantidad:
                ${producto.cantidad}
            </p>


            <button onclick="disminuirCantidad(${indice})">
                ➖
            </button>


            <button onclick="aumentarCantidad(${indice})">
                ➕
            </button>


            <p>
                Precio total:
                $${precioTotalProducto} COP
            </p>


            <button onclick="eliminarDelCarrito(${indice})">
                ❌ Eliminar
            </button>

            <hr>

        `;


        listaCarrito.appendChild(elemento);


        // Sumar al total

        total = total + precioTotalProducto;


        // Sumar cantidad

        cantidadTotal =
            cantidadTotal + producto.cantidad;

    });


    // Mostrar total

    totalCarrito.textContent = total;


    // Mostrar cantidad total

    contadorCarrito.textContent = cantidadTotal;

}


// ===== AUMENTAR CANTIDAD =====

function aumentarCantidad(indice) {

    carrito[indice].cantidad++;

    actualizarCarrito();

}


// ===== DISMINUIR CANTIDAD =====

function disminuirCantidad(indice) {

    carrito[indice].cantidad--;


    // Si llega a cero, eliminar producto

    if (carrito[indice].cantidad <= 0) {

        carrito.splice(indice, 1);

    }


    actualizarCarrito();

}


// ===== ELIMINAR PRODUCTO =====

function eliminarDelCarrito(indice) {

    carrito.splice(indice, 1);

    actualizarCarrito();

}
