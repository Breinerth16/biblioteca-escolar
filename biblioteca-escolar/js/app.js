const biblioteca = new BibliotecaController();

function cargarLibros() {
    UIManager.renderizar(biblioteca.obtenerTodos());
    generarGrafico();
}

document.addEventListener("DOMContentLoaded", () => {

    cargarLibros();

    document
        .getElementById("formLibro")
        .addEventListener("submit", function(e){

            e.preventDefault();

            const titulo =
                document.getElementById("titulo").value;

            const autor =
                document.getElementById("autor").value;

            const anio =
                document.getElementById("anio").value;

            const categoria =
                document.getElementById("categoria").value;

            const nuevoLibro =
                new Libro(
                    Date.now(),
                    titulo,
                    autor,
                    anio,
                    categoria,
                    true
                );

            biblioteca.agregar(nuevoLibro);

            this.reset();

            cargarLibros();
        });

});

function eliminarLibro(id){
    biblioteca.eliminar(id);
    cargarLibros();
}

function cambiarTema(){

    document.body.classList.toggle("dark-mode");
}

function generarGrafico(){

    const libros = biblioteca.obtenerTodos();

    const disponibles =
        libros.filter(l=>l.disponible).length;

    const prestados =
        libros.length - disponibles;

    const ctx =
        document.getElementById("grafico");

    new Chart(ctx,{
        type:"doughnut",
        data:{
            labels:["Disponibles","Prestados"],
            datasets:[{
                data:[disponibles,prestados]
            }]
        }
    });
}
