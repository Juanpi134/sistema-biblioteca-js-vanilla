
export class Ejemplar {
    #id;
    #codigoInventario;
    #libro;
    #estado;

    constructor(id, codigoInventario, libro) {

        if (!libro) {
            throw new Error("El ejemplar debe pertenecer a un libro");
        }

        this.#id = id;
        this.#codigoInventario = codigoInventario;
        this.#libro = libro;
        this.#estado = "DISPONIBLE";
    }

    obtenerId() {
        return this.#id;
    }

    obtenerCodigoInventario() {
        return this.#codigoInventario;
    }

    obtenerLibro() {
        return this.#libro;
    }

    obtenerEstado() {
        return this.#estado;
    }

    estaDisponible() {
        return this.#estado === "DISPONIBLE";
    }

    estaDeBaja() {
        return this.#estado === "BAJA";
    }


    prestar() {

        if (!this.estaDisponible()) {
            throw new Error("El ejemplar no está disponible");
        }

        this.#estado = "PRESTADO";
    }

    devolver() {

        if (this.#estado !== "PRESTADO") {
            throw new Error("El ejemplar no tiene un préstamo activo");
        }

        this.#estado = "DISPONIBLE";
    }

    darDeBaja() {

        if (this.#estado === "PRESTADO") {
            throw new Error("No se puede dar de baja un ejemplar prestado");
        }

        this.#estado = "BAJA";
    }
}
