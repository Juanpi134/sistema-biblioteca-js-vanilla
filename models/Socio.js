
export class Socio {
    #id;
    #nombre;
    #apellido;
    #documento;
    #email;
    #estado;

    constructor(id, nombre, apellido, documento, email) {

        if (!nombre || !apellido || !documento || !email) {
            throw new Error("Todos los datos del socio son obligatorios");
        }

        this.#id = id;
        this.#nombre = nombre;
        this.#apellido = apellido;
        this.#documento = documento;
        this.#email = email;
        this.#estado = "ACTIVO";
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

    obtenerEmail() {
        return this.#email;
    }

    obtenerEstado() {
        return this.#estado;
    }

    estaActivo() {
        return this.#estado === "ACTIVO";
    }

    desactivar() {
        this.#estado = "INACTIVO";
    }

    activar() {
        this.#estado = "ACTIVO";
    }
}
