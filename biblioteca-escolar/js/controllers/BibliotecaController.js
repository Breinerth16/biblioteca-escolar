class BibliotecaController {
    constructor() {
        this.libros = JSON.parse(localStorage.getItem("libros")) || [
            new Libro(1,"El Quijote","Miguel de Cervantes",1605,"Ficción",true),
            new Libro(2,"Cien años de soledad","Gabriel García Márquez",1967,"Ficción",false),
            new Libro(3,"La sombra del viento","Carlos Ruiz Zafón",2001,"Novela",true)
        ];
    }

    guardar() {
        localStorage.setItem("libros", JSON.stringify(this.libros));
    }

    agregar(libro) {
        this.libros.push(libro);
        this.guardar();
    }

    eliminar(id) {
        this.libros = this.libros.filter(l => l.id !== id);
        this.guardar();
    }

    obtenerTodos() {
        return this.libros;
    }
}
