const numeros: number[] = [1, 2, 3, 4, 5];
console.log("Arreglo de números de espacios:", numeros);

const nombres: Array<string> = ["Juan", "María", "Pedro"];
console.log("Arreglo de propietarios:", nombres);

const booleanos: boolean[] = [true, false, true];
console.log("Arreglo de disponibilidad:", booleanos);

console.log("Primer número:", numeros[0]);
console.log("Segundo propietario:", nombres[1]);
console.log("Tercer estado de disponibilidad:", booleanos[2]);

numeros[2] = 10;
console.log("Arreglo de espacios modificado:", numeros);

nombres.push("Ana");
console.log("Arreglo de propietarios modificado:", nombres);

booleanos.pop();
console.log("Arreglo de disponibilidad modificado:", booleanos);

console.log("Longitud del arreglo de números:", numeros.length);
console.log("Longitud del arreglo de propietarios:", nombres.length);
console.log("Longitud del arreglo de disponibilidad:", booleanos.length);

type Producto = {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
};

const producto1: Producto = { id: 1, nombre: "Automóvil", precio: 1.50, disponible: true };
console.log("Vehículo 1:", producto1);

const producto2: Producto = { id: 2, nombre: "Motocicleta", precio: 0.75, disponible: false };
console.log("Vehículo 2:", producto2);

const producto3: Producto = { id: 3, nombre: "Camioneta", precio: 2.00, disponible: true };
console.log("Vehículo 3:", producto3);

const productos: Producto[] = [producto1, producto2, producto3];
console.log("Arreglo de vehículos:", productos);

const catalogo: Array<Producto> = [
    { id: 1, nombre: "Automóvil", precio: 1.50, disponible: true },
    { id: 2, nombre: "Motocicleta", precio: 0.75, disponible: false },
    { id: 3, nombre: "Camioneta", precio: 2.00, disponible: true },
];

console.log("Catálogo de vehículos:", catalogo);
if (catalogo.length > 0) {
    console.log("Primer vehículo del catálogo:", catalogo[0]);
    console.log("Segundo vehículo del catálogo:", catalogo[1]);
    console.log("Tercer vehículo del catálogo:", catalogo[2]);
} else {
    console.log("El catálogo está vacío.");
}

const productosDisponibles: Producto[] = catalogo.filter(producto => producto.disponible);
console.log("Vehículos disponibles:", productosDisponibles);

const nombresProductos: string[] = catalogo.map(producto => producto.nombre);
console.log("Nombres de los vehículos:", nombresProductos);