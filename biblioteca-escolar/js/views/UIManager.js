class UIManager {

    static renderizar(libros) {

        const contenedor = document.getElementById("cardsContainer");
        contenedor.innerHTML = "";

        libros.forEach(libro => {

            contenedor.innerHTML += `
            <div class="col-md-4 col-sm-6 mb-4">
                <div class="card shadow h-100">
                    <div class="card-body">
                        <h5>${libro.titulo}</h5>

                        <p><strong>Autor:</strong> ${libro.autor}</p>
                        <p><strong>Año:</strong> ${libro.anio}</p>
                        <p><strong>Categoría:</strong> ${libro.categoria}</p>

                        <span class="badge ${libro.disponible ? 'bg-success':'bg-danger'}">
                            ${libro.disponible ? 'Disponible':'Prestado'}
                        </span>

                        <hr>

                        <button
                            class="btn btn-danger btn-sm"
                            onclick="eliminarLibro(${libro.id})">
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
            `;
        });
    }
}
