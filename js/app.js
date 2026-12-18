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

        //creamos el boton editar
        let botonEditar = document.createElement("button");

        botonEditar.textContent = "Editar";
        botonEditar.classList.add("btn-editar");
        botonEditar.setAttribute("data-id", producto.id);

        // Construir tarjeta
        informacion.appendChild(nombre);
        informacion.appendChild(categoria);
        informacion.appendChild(precio);

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(informacion);

        // Incorporar tarjeta al catálogo
        productosLista.appendChild(tarjeta);
        informacion.appendChild(botonEditar);

    }

    if (productos.length === 1) {
        contadorProductos.textContent = "1 producto";
    } else {
        contadorProductos.textContent = `${productos.length} productos`;
    }

    sinResultados.hidden = productos.length > 0;
}

mostrarProductos(productos);


productosLista.addEventListener("click", function(event) {

    if (event.target.classList.contains("btn-editar")) {

        let id = Number(event.target.dataset.id);

        cargarProductoParaEditar(id);
    }

});



function cargarProductoParaEditar(id) {

    for (let i = 0; i < productos.length; i++) {

        if (productos[i].id === id) {

            let producto = productos[i];

            nombreProducto.value = producto.nombre;
            categoriaProducto.value = producto.categoria;
            precioProducto.value = producto.precio;
            imagenProducto.value = producto.imagen;

            productoEnEdicionId = producto.id;

            formularioProducto.querySelector("button[type='submit']").textContent = "Guardar cambios";

            mensajeFormulario.textContent = "Modificando producto.";

            break;
        }
    }
}


// Formulario para registrar o modificar
formularioProducto.addEventListener("submit", function(event) {

    event.preventDefault();

    let nombre = nombreProducto.value.trim();
    let categoria = categoriaProducto.value;
    let precio = Number(precioProducto.value);
    let imagen = imagenProducto.value.trim();

    // Validaciones
    if (nombre === "" || categoria === "" || precio <= 0 || imagen === "") {

        mensajeFormulario.textContent = "Completá todos los campos correctamente.";

        return;
    }

    // Determinar si registramos o modificamos
    if (productoEnEdicionId !== null) {

        // MODIFICAR PRODUCTO
        for (let i = 0; i < productos.length; i++) {

            if (productos[i].id === productoEnEdicionId) {

                productos[i].nombre = nombre;
                productos[i].categoria = categoria;
                productos[i].precio = precio;
                productos[i].imagen = imagen;

                break;
            }
        }

        mensajeFormulario.textContent = "Producto modificado correctamente.";

    } else {

        // REGISTRAR PRODUCTO
        let nuevoProducto = {
            id: obtenerNuevoId(),
            nombre: nombre,
            categoria: categoria,
            precio: precio,
            imagen: imagen
        };

        productos.push(nuevoProducto);

        mensajeFormulario.textContent = "Producto registrado correctamente.";
    }

    // Actualizar la interfaz
    actualizarCatalogo();

    // Limpiar el formulario
    formularioProducto.reset();

    // Restablecer el estado
    productoEnEdicionId = null;

    formularioProducto.querySelector("button[type='submit']").textContent = "Registrar producto";

});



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
    let nuevoId = obtenerNuevoId();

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



function obtenerNuevoId() {

    let nuevoId = 1;

    for (let i = 0; i < productos.length; i++) {

        if (productos[i].id >= nuevoId) {
            nuevoId = productos[i].id + 1;
        }

    }

    return nuevoId;
}


function actualizarCatalogo() {

    productosFiltrados = buscarProductos(productos, terminoBusqueda);

    productosFiltrados = filtrarProductos(productosFiltrados, categoriaSeleccionada);

    productosFiltrados = ordenarProductos(productosFiltrados, criterioOrdenamiento);

    mostrarProductos(productosFiltrados);

}


actualizarCatalogo();



