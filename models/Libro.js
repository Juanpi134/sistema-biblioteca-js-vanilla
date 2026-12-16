
export class Libro {
    #id;
    #titulo;
    #autor;
    #isbn;
    #categoria;

    constructor(id, titulo, autor, isbn, categoria) {

        if (!titulo || !autor || !isbn || !categoria) {
            throw new Error("Los datos del libro son obligatorios");
        }

        this.#id = id;
        this.#titulo = titulo;
        this.#autor = autor;
        this.#isbn = isbn;
        this.#categoria = categoria;
    }

    obtenerId() {
        return this.#id;
    }

    obtenerTitulo() {
        return this.#titulo;
    }

    obtenerAutor() {
        return this.#autor;
    }

    obtenerIsbn() {
        return this.#isbn;
    }

    obtenerCategoria() {
        return this.#categoria;
    }

    modificarTitulo(nuevoTitulo) {

        if (!nuevoTitulo) {
            throw new Error("El título es obligatorio");
        }

        this.#titulo = nuevoTitulo;
    }

    modificarAutor(nuevoAutor) {

        if (!nuevoAutor) {
            throw new Error("El autor es obligatorio");
        }

        this.#autor = nuevoAutor;
    }

    modificarCategoria(nuevaCategoria) {

        if (!nuevaCategoria) {
            throw new Error("La categoría es obligatoria");
        }

        this.#categoria = nuevaCategoria;
    }
}
