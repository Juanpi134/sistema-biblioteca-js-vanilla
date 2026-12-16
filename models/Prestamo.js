
export class Prestamo {
    #id;
    #ejemplar;
    #socio;
    #bibliotecario;
    #fechaPrestamo;
    #fechaVencimiento;
    #fechaDevolucion;

    constructor(id, ejemplar, socio, bibliotecario, fechaPrestamo, fechaVencimiento) {

        if (!ejemplar || !socio || !bibliotecario) {
            throw new Error("Faltan datos para registrar el préstamo");
        }

        if (fechaVencimiento <= fechaPrestamo) {
            throw new Error("La fecha de vencimiento debe ser posterior al préstamo");
        }

        this.#id = id;
        this.#ejemplar = ejemplar;
        this.#socio = socio;
        this.#bibliotecario = bibliotecario;
        this.#fechaPrestamo = new Date(fechaPrestamo);
        this.#fechaVencimiento = new Date(fechaVencimiento);
        this.#fechaDevolucion = null;
    }

    obtenerId() {
        return this.#id;
    }

    obtenerEjemplar() {
        return this.#ejemplar;
    }

    obtenerSocio() {
        return this.#socio;
    }

    obtenerBibliotecario() {
        return this.#bibliotecario;
    }

    obtenerFechaPrestamo() {
        return this.#fechaPrestamo;
    }

    obtenerFechaVencimiento() {
        return this.#fechaVencimiento;
    }

    obtenerFechaDevolucion() {
        return this.#fechaDevolucion;
    }

    estaDevuelto() {
        return this.#fechaDevolucion !== null;
    }

    estaVencido(fechaActual = new Date()) {

        return !this.estaDevuelto() &&
            fechaActual > this.#fechaVencimiento;
    }


    registrarDevolucion(fechaDevolucion = new Date()) {

        const fecha = new Date(fechaDevolucion);

        if (Number.isNaN(fecha.getTime())) {
            throw new Error("La fecha de devolución no es válida");
        }

        if (this.estaDevuelto()) {
            throw new Error("El préstamo ya fue devuelto");
        }

        if (fecha < this.#fechaPrestamo) {
            throw new Error("La devolución no puede ser anterior al préstamo");
        }

        this.#fechaDevolucion = fecha;
    }

    obtenerEstado(fechaActual = new Date()) {

        if (this.estaDevuelto()) {
            return "DEVUELTO";
        }

        if (this.estaVencido(fechaActual)) {
            return "VENCIDO";
        }

        return "ACTIVO";
    }
}
