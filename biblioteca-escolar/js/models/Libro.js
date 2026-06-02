class Libro {
    constructor(id, titulo, autor, anio, categoria, disponible = true) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.anio = anio;
        this.categoria = categoria;
        this.disponible = disponible;
    }
}
