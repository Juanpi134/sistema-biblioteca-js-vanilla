export class SocioRepository {
    #socios;

    constructor(socios = []) {
        this.#socios = [...socios];
    }

    buscarPorId(id) {
        return this.#socios.find(socio => socio.obtenerId() === id) || null;
    }

    listarTodos() {
        return [...this.#socios];
    }

    guardar(socio) {
        const socioExistente = this.buscarPorId(socio.obtenerId());

        if (socioExistente) {
            throw new Error("Ya existe un socio con ese ID");
        }

        this.#socios.push(socio);
        return socio;
    }
}