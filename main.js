
import { Libro } from "./models/Libro.js";
import { Ejemplar } from "./models/Ejemplar.js";
import { Socio } from "./models/Socio.js";
import { Bibliotecario } from "./models/Bibliotecario.js";
import { Prestamo } from "./models/Prestamo.js";


import { SocioRepository } from "./repositories/SocioRepository.js";
import { EjemplarRepository } from "./repositories/EjemplarRepository.js";

/*
// 1. Crear un libro
const libro = new Libro(
    1,
    "El principito",
    "Antoine de Saint-Exupéry",
    "9780156012195",
    "Literatura"
);

// 2. Crear ejemplares del libro
const ejemplar1 = new Ejemplar(1, "EJ-001", libro);
const ejemplar2 = new Ejemplar(2, "EJ-002", libro);

// 3. Crear un socio
const socio = new Socio(
    1,
    "Juan",
    "Pérez",
    "40123456",
    "juan@email.com"
);

// 4. Crear un bibliotecario
const bibliotecario = new Bibliotecario(
    1,
    "María",
    "Gómez",
    "30123456"
);

// 5. Consultar información
console.log(libro.obtenerTitulo());

console.log(ejemplar1.estaDisponible());

console.log(socio.obtenerNombreCompleto());

console.log(bibliotecario.obtenerNombreCompleto());

// 6. Registrar un préstamo
ejemplar1.prestar();

const prestamo = new Prestamo(
    1,
    ejemplar1,
    socio,
    bibliotecario,
    new Date(2026, 11, 16),
    new Date(2026, 11, 30)
);

console.log(prestamo.obtenerEstado());

console.log(ejemplar1.obtenerEstado());

// 7. Registrar devolución
prestamo.registrarDevolucion(
    new Date(2026, 11, 20)
);

ejemplar1.devolver();

console.log(prestamo.obtenerEstado());
console.log(ejemplar1.obtenerEstado());

*/
// Libros
const libro1 = new Libro(
    1,
    "El principito",
    "Antoine de Saint-Exupéry",
    "9780156012195",
    "Literatura"
);

// Ejemplares
const ejemplar1 = new Ejemplar(1, "INV-001", libro1);
const ejemplar2 = new Ejemplar(2, "INV-002", libro1);

// Socios
const socio1 = new Socio(
    1,
    "Juan",
    "Pérez",
    "12345678",
    "juan@email.com"
);

const socio2 = new Socio(
    2,
    "María",
    "Gómez",
    "87654321",
    "maria@email.com"
);

// Repositorios
const socioRepository = new SocioRepository([
    socio1,
    socio2
]);

const ejemplarRepository = new EjemplarRepository([
    ejemplar1,
    ejemplar2
]);

// Consultas
const socioEncontrado = socioRepository.buscarPorId(1);
const ejemplarEncontrado = ejemplarRepository.buscarPorId(2);

console.log(socioEncontrado.obtenerNombreCompleto());
console.log(ejemplarEncontrado.obtenerCodigoInventario());

console.log(socioRepository.listarTodos());
console.log(ejemplarRepository.listarTodos());