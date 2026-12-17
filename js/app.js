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

    productos.forEach(function(producto) {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("producto-card");

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="producto-info">
                <h3>${producto.nombre}</h3>
                <p>${producto.categoria}</p>
                <span>$${producto.precio}</span>
            </div>
        `;

        productosLista.appendChild(tarjeta);

    });

    contadorProductos.textContent = `${productos.length} productos`;

    sinResultados.hidden = productos.length > 0;
}