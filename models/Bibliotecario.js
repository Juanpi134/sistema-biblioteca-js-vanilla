
export class Bibliotecario {
    #id;
    #nombre;
    #apellido;
    #documento;

    constructor(id, nombre, apellido, documento) {

        if (!nombre || !apellido || !documento) {
            throw new Error("Los datos del bibliotecario son obligatorios");
        }

        this.#id = id;
        this.#nombre = nombre;
        this.#apellido = apellido;
        this.#documento = documento;
    }

    obtenerId() {
        return this.#id;
    }

    obtenerNombreCompleto() {
        return `${this.#nombre} ${this.#apellido}`;
    }

    obtenerDocumento() {
        return this.#documento;
    }
}
