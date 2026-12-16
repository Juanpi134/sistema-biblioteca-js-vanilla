export class EjemplarRepository {
    #ejemplares;

    constructor(ejemplares = []) {
        this.#ejemplares = [...ejemplares];
    }

    buscarPorId(id) {
        return this.#ejemplares.find(
            ejemplar => ejemplar.obtenerId() === id
        ) || null;
    }

    listarTodos() {
        return [...this.#ejemplares];
    }

    guardar(ejemplar) {
        const ejemplarExistente = this.buscarPorId(ejemplar.obtenerId());

        if (ejemplarExistente) {
            throw new Error("Ya existe un ejemplar con ese ID");
        }

        this.#ejemplares.push(ejemplar);
        return ejemplar;
    }
}