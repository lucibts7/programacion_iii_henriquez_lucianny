type Perfil = {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
};

const perfil1: Perfil = {
    nombre: "Lucianny Henriquez",
    edad: 21,
    correo: "lucianny.henriquez@example.com",
    activo: true
};
console.log(`Perfil 1: ${perfil1.nombre}, ${perfil1.edad} años, ${perfil1.correo}, ${perfil1.activo}`);

interface Producto {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const producto1: Producto = {
    id: 1,
    nombre: "Automóvil",
    precio: 1.50,
    disponible: true
};
console.log(`Vehículo 1: ${producto1.nombre}, Precio: ${producto1.precio}, Disponible: ${producto1.disponible}`);

const producto2: Producto = {
    id: 2,
    nombre: "Motocicleta",
    precio: 0.75,
    disponible: false
};
console.log(`Vehículo 2: ${producto2.nombre}, Precio: ${producto2.precio}, Disponible: ${producto2.disponible}`);

const productos: Array<Producto> = [producto1, producto2];
console.log("Lista de vehículos:");
productos.forEach((producto) => {
    console.log(`- ${producto.nombre}, Precio: ${producto.precio}, Disponible: ${producto.disponible}`);
});