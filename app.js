
const contenedor = document.getElementById("productosContainer");
const buscador = document.getElementById("buscarProducto");
const categoriasContainer = document.getElementById("categoriasProductos");
const botonVerMas = document.getElementById("verMasProductos");
const contador = document.getElementById("contadorProductos");

const productosPorPagina = 6;

let categoriaSeleccionada = "Todos";
let cantidadVisible = productosPorPagina;

// COMPROBAR ELEMENTOS HTML

if (!contenedor || !categoriasContainer || !botonVerMas || !contador) {
    console.error("Faltan elementos del catálogo en el HTML.");
}

// COMPROBAR PRODUCTOS

if (typeof productos === "undefined" || !Array.isArray(productos)) {
    console.error("No se encontró el arreglo de productos. Revisa productos.js.");
} else if (contenedor && categoriasContainer && botonVerMas && contador) {

    // ESCAPAR CARACTERES HTML

    function escaparHTML(texto = "") {
        return String(texto).replace(/[&<>"']/g, caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[caracter]);
    }

    // CREAR CATEGORIAS

    function crearCategorias() {
        const categorias = [
            "Todos",
            ...new Set(
                productos.map(p => p.categoria).filter(Boolean)
            )
        ];

        categoriasContainer.innerHTML = categorias.map(categoria => `
            <button
                type="button"
                class="filtro-categoria ${categoria === categoriaSeleccionada ? "activo" : ""}"
                data-categoria="${escaparHTML(categoria)}">
                ${escaparHTML(categoria)}
            </button>
        `).join("");
    }

    // FILTRAR PRODUCTOS

    function obtenerProductosFiltrados() {
        const texto = buscador ? buscador.value.toLowerCase().trim() : "";

        return productos.filter(producto => {
            const nombre = String(producto.nombre || "");
            const categoria = String(producto.categoria || "");
            const descripcion = String(producto.descripcion || "");

            const coincideCategoria =
                categoriaSeleccionada === "Todos" ||
                categoria === categoriaSeleccionada;

            const contenido = `${nombre} ${categoria} ${descripcion}`.toLowerCase();

            return coincideCategoria && contenido.includes(texto);
        });
    }

    // MOSTRAR PRODUCTOS

    function mostrarProductos() {
        const resultados = obtenerProductosFiltrados();
        const productosVisibles = resultados.slice(0, cantidadVisible);

        contenedor.innerHTML = "";

        if (resultados.length === 0) {
            contenedor.innerHTML = `
                <div class="col-12 text-center py-5">
                    <h4>No encontramos productos</h4>
                    <p>Prueba con otra búsqueda o categoría.</p>
                </div>
            `;
        } else {
            productosVisibles.forEach(producto => {
                const nombre = escaparHTML(producto.nombre || "Producto CBM");
                const categoria = escaparHTML(producto.categoria || "");
                const descripcion = escaparHTML(producto.descripcion || "");
                const imagen = escaparHTML(producto.imagen || "");

                const mensaje = encodeURIComponent(
                    `Hola Silvania, quiero información sobre ${producto.nombre || "un producto CBM"}`
                );

                contenedor.innerHTML += `
                    <div class="col-6 col-lg-3 mb-4">
                        <div class="producto-card">

                            <div class="producto-imagen">
                                <img
                                    src="${imagen}"
                                    alt="${nombre}"
                                    loading="lazy"
                                    onerror="this.style.display='none'">
                            </div>

                            <span class="categoria">${categoria}</span>

                            <h3>${nombre}</h3>

                            <p class="descripcion">${descripcion}</p>

                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                class="btn btn-success w-100"
                                href="https://wa.me/34664497317?text=${mensaje}">
                                <i class="fab fa-whatsapp"></i>
                                Consultar
                            </a>

                        </div>
                    </div>
                `;
            });
        }

        contador.textContent =
            `Mostrando ${productosVisibles.length} de ${resultados.length} productos`;

        botonVerMas.style.display =
            resultados.length > cantidadVisible ? "inline-block" : "none";
    }

    // CAMBIAR CATEGORIA

    categoriasContainer.addEventListener("click", function(e) {
        const boton = e.target.closest(".filtro-categoria");

        if (!boton) return;

        categoriaSeleccionada = boton.dataset.categoria;
        cantidadVisible = productosPorPagina;

        crearCategorias();
        mostrarProductos();
    });

    // BUSCADOR

    if (buscador) {
        buscador.addEventListener("input", function() {
            cantidadVisible = productosPorPagina;
            mostrarProductos();
        });
    }

    // VER MAS

    botonVerMas.addEventListener("click", function() {
        cantidadVisible += productosPorPagina;
        mostrarProductos();
    });

    // INICIAR

    crearCategorias();
    mostrarProductos();

    console.log("Catálogo CBM cargado:", productos.length, "productos");
}
