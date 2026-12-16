
import { Prestamo } from "../models/Prestamo.js";

export class BibliotecaService {

    #socioRepository;
    #ejemplarRepository;
    #bibliotecarioRepository;
    #prestamoRepository;

    constructor(
        socioRepository,
        ejemplarRepository,
        bibliotecarioRepository,
        prestamoRepository
    ) {

        this.#socioRepository = socioRepository;
        this.#ejemplarRepository = ejemplarRepository;
        this.#bibliotecarioRepository = bibliotecarioRepository;
        this.#prestamoRepository = prestamoRepository;
    }

    realizarPrestamo(idSocio, idEjemplar, idBibliotecario) {

        // 1. Buscar socio
        const socio = this.#socioRepository.buscarPorId(idSocio);

        if (!socio) {
            throw new Error("El socio no existe");
        }

        // 2. Validar estado del socio
        if (!socio.estaActivo()) {
            throw new Error("El socio está inactivo");
        }

        // 3. Consultar préstamos del socio
        const prestamosSocio = this.consultarPrestamosPorSocio(idSocio);

        const tienePrestamosVencidos = prestamosSocio.some(
            prestamo => prestamo.estaVencido()
        );

        if (tienePrestamosVencidos) {
            throw new Error(
                "El socio tiene préstamos vencidos pendientes de devolución"
            );
        }

        // 4. Buscar ejemplar
        const ejemplar = this.#ejemplarRepository.buscarPorId(idEjemplar);

        if (!ejemplar) {
            throw new Error("El ejemplar no existe");
        }

        // 5. Validar disponibilidad
        if (!ejemplar.estaDisponible()) {
            throw new Error("El ejemplar no está disponible");
        }

        // 6. Buscar bibliotecario
        const bibliotecario = this.#bibliotecarioRepository.buscarPorId(
            idBibliotecario
        );

        if (!bibliotecario) {
            throw new Error("El bibliotecario no existe");
        }

        // 7. Crear préstamo
        const fechaPrestamo = new Date();
        const fechaVencimiento = new Date(fechaPrestamo);

        fechaVencimiento.setDate(fechaVencimiento.getDate() + 14);

        const prestamo = new Prestamo(
            this.#prestamoRepository.obtenerProximoId(),
            ejemplar,
            socio,
            bibliotecario,
            fechaPrestamo,
            fechaVencimiento
        );

        // 8. Actualizar disponibilidad
        ejemplar.prestar();

        // 9. Guardar préstamo
        try {

            this.#prestamoRepository.guardar(prestamo);

        } catch (error) {

            // Revertir el estado del ejemplar si falla el guardado
            ejemplar.devolver();

            throw error;
        }

        return prestamo;
    }

    registrarDevolucion(idPrestamo, fechaDevolucion = new Date()) {

        // 1. Buscar préstamo
        const prestamo = this.#prestamoRepository.buscarPorId(idPrestamo);

        if (!prestamo) {
            throw new Error("El préstamo no existe");
        }

        // 2. Verificar que no esté devuelto
        if (prestamo.estaDevuelto()) {
            throw new Error("El préstamo ya fue devuelto");
        }

        // 3. Obtener ejemplar
        const ejemplar = prestamo.obtenerEjemplar();

        // 4. Registrar devolución
        prestamo.registrarDevolucion(fechaDevolucion);

        // 5. Actualizar disponibilidad
        ejemplar.devolver();

        return prestamo;
    }

    consultarPrestamos() {

        return this.#prestamoRepository.listarTodos();
    }

    consultarPrestamosPorSocio(idSocio) {

        return this.#prestamoRepository
            .listarTodos()
            .filter(
                prestamo => prestamo.obtenerSocio().obtenerId() === idSocio
            );
    }

    consultarPrestamosVencidos() {

        return this.#prestamoRepository
            .listarTodos()
            .filter(
                prestamo => prestamo.estaVencido()
            );
    }
}
