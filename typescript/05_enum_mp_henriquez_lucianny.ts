console.log("Enumeraciones en TypeScript:");

enum Color {
    Rojo="Rojo",
    Verde="Verde Claro",
    Azul="Azul",
}

const colorFavorito: Color = Color.Verde;
console.log(`Color favorito para la señalización: ${colorFavorito}`);

enum Estado {
    Activo = 1,
    Inactivo,
    Pendiente
}

const estadoActual: Estado = Estado.Activo;
console.log(`Estado actual del estacionamiento: ${estadoActual}`);

console.log("Uniones en TypeScript:");

type ID = number | string;

const id1: ID = 123;
console.log(`ID del vehículo 1: ${id1}`);

const id2: ID = "ABC123";
console.log(`Placa del vehículo 2: ${id2}`);

type ResultadoOperacion = "Éxito" | "Error";

const resultado1: ResultadoOperacion = "Éxito";
console.log(`Resultado del registro: ${resultado1}`);

console.log("Uniones de literal types en TypeScript:");

type Direccion = "Norte" | "Sur" | "Este" | "Oeste";

const direccion1: Direccion = "Norte";
console.log(`Dirección de entrada: ${direccion1}`);

const direccion2: Direccion = "Este";
console.log(`Dirección de salida: ${direccion2}`);

type Dado = 1 | 2 | 3 | 4 | 5 | 6;
const dado: Dado = 4;
console.log(`Número de espacio seleccionado: ${dado}`);