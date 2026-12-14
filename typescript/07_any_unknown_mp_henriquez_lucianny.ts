let vehiculoSensor: any = "8500";
vehiculoSensor = 8500;
vehiculoSensor = true;
vehiculoSensor = null;

let vehiculoSensor2: any = "8500";
let recargarVehiculo: number = 1500;
const energiaTotal = vehiculoSensor2 + recargarVehiculo;
console.log(`La energía total es: ${energiaTotal}`);
vehiculoSensor2 = 8500;
const energiaTotal2 = vehiculoSensor2 + recargarVehiculo;
console.log(`La energía total es: ${energiaTotal2}`);

const vehiculoSensor3: unknown = "8500";
if (typeof vehiculoSensor3 === "string") {
    const energiaTotal3 = parseInt(vehiculoSensor3) + recargarVehiculo;
    console.log(`La energía total es: ${energiaTotal3}`);
} else {
    console.log("La lectura del sensor no es un string válido.");
}

function emergenciaReactor(mensaje: string): never {
    throw new Error(mensaje);
}

const temperatura: number = 1200;
const limiteCritico: number = 1000;
if (temperatura > limiteCritico) {
    emergenciaReactor("¡Alerta! La temperatura del sistema de estacionamiento ha superado el límite crítico.");
}

console.log("El sistema de monitoreo del estacionamiento está funcionando correctamente.");