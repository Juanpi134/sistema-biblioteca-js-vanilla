
import { Libro } from "./models/Libro.js";
import { Ejemplar } from "./models/Ejemplar.js";
import { Socio } from "./models/Socio.js";
import { Bibliotecario } from "./models/Bibliotecario.js";
import { Prestamo } from "./models/Prestamo.js";

import { SocioRepository } from "./repositories/SocioRepository.js";
import { EjemplarRepository } from "./repositories/EjemplarRepository.js";
import { BibliotecarioRepository } from "./repositories/BibliotecarioRepository.js";
import { PrestamoRepository } from "./repositories/PrestamoRepository.js";

import { BibliotecaService } from "./services/BibliotecaService.js";


function crearSistema(prestamosIniciales = []) {

    const libro = new Libro(
        1,
        "El principito",
        "Antoine de Saint-Exupéry",
        "9780156012195",
        "Literatura"
    );

    const ejemplar1 = new Ejemplar(1, "INV-001", libro);
    const ejemplar2 = new Ejemplar(2, "INV-002", libro);

    const socio = new Socio(
        1,
        "Juan",
        "Pérez",
        "12345678",
        "juan@email.com"
    );

    const bibliotecario = new Bibliotecario(
        1,
        "Carlos",
        "Rodríguez",
        "11222333"
    );

    const socioRepository = new SocioRepository([socio]);

    const ejemplarRepository = new EjemplarRepository([
        ejemplar1,
        ejemplar2
    ]);

    const bibliotecarioRepository = new BibliotecarioRepository([
        bibliotecario
    ]);

    const prestamoRepository = new PrestamoRepository(
        prestamosIniciales
    );

    const bibliotecaService = new BibliotecaService(
        socioRepository,
        ejemplarRepository,
        bibliotecarioRepository,
        prestamoRepository
    );

    return {
        socio,
        ejemplar1,
        ejemplar2,
        bibliotecario,
        prestamoRepository,
        bibliotecaService
    };
}




function probarRechazo(nombre, operacion, mensajeEsperado) {

    try {
        operacion();

        console.error("ERROR EN PRUEBA:", nombre);
        console.error("Se esperaba una excepción.");

    } catch (error) {

        if (error.message.includes(mensajeEsperado)) {
            console.log("PRUEBA CORRECTA:", nombre);
        } else {
            console.error("ERROR EN PRUEBA:", nombre);
            console.error("Mensaje recibido:", error.message);
            console.error("Mensaje esperado:", mensajeEsperado);
        }
    }
}


function probarAceptacion(nombre, operacion) {

    try {
        const resultado = operacion();

        if (resultado) {
            console.log("PRUEBA CORRECTA:", nombre);
        } else {
            console.error("ERROR EN PRUEBA:", nombre);
        }

    } catch (error) {
        console.error("ERROR EN PRUEBA:", nombre);
        console.error(error.message);
    }
}




/* CASO 1: SOCIO INEXISTENTE */

{
    const sistema = crearSistema();

    probarRechazo(
        "Rechazar socio inexistente",
        () => sistema.bibliotecaService.realizarPrestamo(100, 1, 1),
        "El socio no existe"
    );
}


/* CASO 2: SOCIO INACTIVO */

{
    const sistema = crearSistema();

    sistema.socio.desactivar();

    probarRechazo(
        "Rechazar socio inactivo",
        () => sistema.bibliotecaService.realizarPrestamo(1, 1, 1),
        "El socio está inactivo"
    );
}


/* CASO 3: EJEMPLAR INEXISTENTE */

{
    const sistema = crearSistema();

    probarRechazo(
        "Rechazar ejemplar inexistente",
        () => sistema.bibliotecaService.realizarPrestamo(1, 100, 1),
        "El ejemplar no existe"
    );
}


/* CASO 4: EJEMPLAR YA PRESTADO */

{
    const sistema = crearSistema();

    sistema.ejemplar1.prestar();

    probarRechazo(
        "Rechazar ejemplar prestado",
        () => sistema.bibliotecaService.realizarPrestamo(1, 1, 1),
        "El ejemplar no está disponible"
    );
}


/* CASO 5: BIBLIOTECARIO INEXISTENTE */

{
    const sistema = crearSistema();

    probarRechazo(
        "Rechazar bibliotecario inexistente",
        () => sistema.bibliotecaService.realizarPrestamo(1, 1, 100),
        "El bibliotecario no existe"
    );
}


/* CASO 6: SOCIO CON PRÉSTAMO VENCIDO */

{
    const sistema = crearSistema();

    const fechaPrestamo = new Date();
    fechaPrestamo.setDate(fechaPrestamo.getDate() - 30);

    const fechaVencimiento = new Date();
    fechaVencimiento.setDate(fechaVencimiento.getDate() - 16);

    const prestamoVencido = new Prestamo(
        1,
        sistema.ejemplar1,
        sistema.socio,
        sistema.bibliotecario,
        fechaPrestamo,
        fechaVencimiento
    );

    // El ejemplar del préstamo anterior sigue prestado.
    sistema.ejemplar1.prestar();

    sistema.prestamoRepository.guardar(prestamoVencido);

    probarRechazo(
        "Rechazar socio con préstamo vencido",
        () => sistema.bibliotecaService.realizarPrestamo(1, 2, 1),
        "préstamos vencidos pendientes de devolución"
    );
}


/* CASO 7: PRÉSTAMO CORRECTO */

{
    const sistema = crearSistema();

    probarAceptacion(
        "Registrar préstamo correctamente",
        () => {
            const prestamo = sistema.bibliotecaService.realizarPrestamo(
                1,
                1,
                1
            );

            return (
                prestamo.obtenerId() === 1 &&
                sistema.ejemplar1.obtenerEstado() === "PRESTADO" &&
                sistema.prestamoRepository.listarTodos().length === 1
            );
        }
    );
}
