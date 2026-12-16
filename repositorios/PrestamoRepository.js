
export class PrestamoRepository {
    #prestamos;

    constructor(prestamos = []) {
        this.#prestamos = [...prestamos];
    }

    buscarPorId(id) {
        return this.#prestamos.find(
            prestamo => prestamo.obtenerId() === id
        ) || null;
    }

    listarTodos() {
        return [...this.#prestamos];
    }

    obtenerProximoId() {
        if (this.#prestamos.length === 0) {
            return 1;
        }

        const mayorId = Math.max(
            ...this.#prestamos.map(prestamo => prestamo.obtenerId())
        );

        return mayorId + 1;
    }

    guardar(prestamo) {
        const existente = this.buscarPorId(prestamo.obtenerId());

        if (existente) {
            throw new Error("Ya existe un préstamo con ese ID");
        }

        this.#prestamos.push(prestamo);

        return prestamo;
    }
}
