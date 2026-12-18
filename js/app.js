// Elementos del catálogo
const productosLista = document.querySelector("#productos-lista");
const contadorProductos = document.querySelector("#contador-productos");
const sinResultados = document.querySelector("#sin-resultados");

// Buscador
const formularioBusqueda = document.querySelector("#busqueda-form");
const inputBusqueda = document.querySelector("#buscar-producto");

// Filtros y ordenamiento
const filtroCategoria = document.querySelector("#filtro-categoria");
const ordenProductos = document.querySelector("#orden-productos");

const formularioProducto = document.querySelector("#producto-form");

const nombreProducto = document.querySelector("#nombre-producto");
const categoriaProducto = document.querySelector("#categoria-producto");
const precioProducto = document.querySelector("#precio-producto");
const imagenProducto = document.querySelector("#imagen-producto");

const mensajeFormulario = document.querySelector("#mensaje-formulario");


let terminoBusqueda = "";
let categoriaSeleccionada = "";
let criterioOrdenamiento = "nombre";

//creacion del arreglo de productos
const productos = [
    {
        id: 1,
        nombre: "Teclado mecánico",
        categoria: "Perifericos",
        precio: 45000,
        imagen: "./assets/images/teclado.jpg"
    },
    {
        id: 2,
        nombre: "Mouse gamer",
        categoria: "Perifericos",
        precio: 25000,
        imagen: "./assets/images/mouse.jpg"
    },
    {
        id: 3,
        nombre: "Monitor Samsung",
        categoria: "Monitores",
        precio: 180000,
        imagen: "./assets/images/monitor.jpg"
    }
];




function mostrarProductos(productos) {

    productosLista.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {

        let producto = productos[i];

        // Crear tarjeta
        let tarjeta = document.createElement("article");
        tarjeta.classList.add("producto-card");

        // Crear imagen
        let imagen = document.createElement("img");
        imagen.setAttribute("src", producto.imagen);
        imagen.setAttribute("alt", producto.nombre);

        // Crear contenedor de información
        let informacion = document.createElement("div");
        informacion.classList.add("producto-info");

        // Crear nombre
        let nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        // Crear categoría
        let categoria = document.createElement("p");
        categoria.textContent = producto.categoria;

        // Crear precio
        let precio = document.createElement("span");
        precio.textContent = `$${producto.precio}`;

        // Construir tarjeta
        informacion.appendChild(nombre);
        informacion.appendChild(categoria);
        informacion.appendChild(precio);

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(informacion);

        // Incorporar tarjeta al catálogo
        productosLista.appendChild(tarjeta);

    }

    if (productos.length === 1) {
        contadorProductos.textContent = "1 producto";
    } else {
        contadorProductos.textContent = `${productos.length} productos`;
    }

    sinResultados.hidden = productos.length > 0;
}

mostrarProductos(productos);




formularioBusqueda.addEventListener("submit", function (event) {

    event.preventDefault();

    // Obtener el texto ingresado.
    // Buscar productos por nombre.
    // Mostrar los resultados.


    terminoBusqueda = inputBusqueda.value;

    actualizarCatalogo();

});




filtroCategoria.addEventListener("change", function () {

    // Obtener la categoría seleccionada.
    // Filtrar los productos.
    // Mostrar los resultados.

    categoriaSeleccionada = filtroCategoria.value;

    actualizarCatalogo();

});




ordenProductos.addEventListener("change", function () {

    // Obtener el criterio seleccionado.
    // Ordenar los productos.
    // Mostrar los resultados.

    criterioOrdenamiento = ordenProductos.value;

    actualizarCatalogo();

});


// Buscar productos
function buscarProductos(productos, termino) {

    let resultados = [];

    termino = termino.toLowerCase().trim();

    for (let i = 0; i < productos.length; i++) {

        let nombre = productos[i].nombre.toLowerCase();

        if (nombre.includes(termino)) {
            resultados.push(productos[i]);
        }

    }

    return resultados;
}



// Filtrar por categoría
function filtrarProductos(productos, categoria) {

    let resultados = [];

    for (let i = 0; i < productos.length; i++) {

        if (categoria === "" || productos[i].categoria === categoria) {

            resultados.push(productos[i]);

        }

    }

    return resultados;
}


// Ordenar productos
function ordenarProductos(productos, criterio) {

    let resultados = [...productos];

    for (let i = 0; i < resultados.length - 1; i++) {

        for (let j = 0; j < resultados.length - 1 - i; j++) {

            let intercambiar = false;

            if (criterio === "nombre") {

                if (resultados[j].nombre.toLowerCase() > resultados[j + 1].nombre.toLowerCase()) {
                    intercambiar = true;
                }

            } else if (criterio === "precio-asc") {

                if (resultados[j].precio > resultados[j + 1].precio) {
                    intercambiar = true;
                }

            } else if (criterio === "precio-desc") {

                if (resultados[j].precio < resultados[j + 1].precio) {
                    intercambiar = true;
                }

            }

            if (intercambiar) {

                let auxiliar = resultados[j];

                resultados[j] = resultados[j + 1];

                resultados[j + 1] = auxiliar;

            }

        }

    }

    return resultados;
}


formularioProducto.addEventListener("submit", function (event) {

    event.preventDefault();

    // Obtener los valores del formulario.
    let nombre = nombreProducto.value.trim();

    let categoria = categoriaProducto.value;

    let precio = Number(precioProducto.value);

    let imagen = imagenProducto.value.trim();
    // Validar los datos.
    if (nombre === "" || categoria === "" || imagen === "" || precio < 0 || !Number.isFinite(precio) || precioProducto.value.trim() === "") {

        mensajeFormulario.textContent = "Completá correctamente todos los campos.";

        return;
    }
    // Construir el producto.
    let nuevoId = 1;

    for (let i = 0; i < productos.length; i++) {

        if (productos[i].id >= nuevoId) {
            nuevoId = productos[i].id + 1;
        }

    }

    let nuevoProducto = {
        id: nuevoId,
        nombre: nombre,
        categoria: categoria,
        precio: precio,
        imagen: imagen
    };
    // Incorporar el producto a la colección.
    productos.push(nuevoProducto);
    // Actualizar el catálogo.
    actualizarCatalogo();

    formularioProducto.reset();

    mensajeFormulario.textContent = "Producto registrado correctamente.";
});

function actualizarCatalogo() {

    productosFiltrados = buscarProductos(productos, terminoBusqueda);

    productosFiltrados = filtrarProductos(productosFiltrados, categoriaSeleccionada);

    productosFiltrados = ordenarProductos(productosFiltrados, criterioOrdenamiento);

    mostrarProductos(productosFiltrados);

}


actualizarCatalogo();



