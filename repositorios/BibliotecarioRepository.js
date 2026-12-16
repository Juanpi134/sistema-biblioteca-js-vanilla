
export class BibliotecarioRepository {
    #bibliotecarios;

    constructor(bibliotecarios = []) {
        this.#bibliotecarios = [...bibliotecarios];
    }

    buscarPorId(id) {
        return this.#bibliotecarios.find(
            bibliotecario => bibliotecario.obtenerId() === id
        ) || null;
    }

    listarTodos() {
        return [...this.#bibliotecarios];
    }

    guardar(bibliotecario) {
        const existente = this.buscarPorId(bibliotecario.obtenerId());

        if (existente) {
            throw new Error("Ya existe un bibliotecario con ese ID");
        }

        this.#bibliotecarios.push(bibliotecario);

        return bibliotecario;
    }
}
