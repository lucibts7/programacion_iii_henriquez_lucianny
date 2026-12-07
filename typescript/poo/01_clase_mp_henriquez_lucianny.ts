class Robot {
    nombre: string;
    energia: number;
    constructor(nombre: string, energia: number) {
        this.nombre = nombre;
        this.energia = energia;
    }

    atacar(consumo: number, reserva: number): void {
        if (consumo > this.energia) {
            throw new Error('El consumo no puede ser mayor que la energía disponible');
        }
        this.energia -= consumo + reserva;
        console.log(`${this.nombre} ha realizado una operación. Energía restante: ${this.energia} vatios`);
    }
}

const mazinger = new Robot('Control de acceso', 7000);
const afrodita = new Robot('Sistema de seguridad', 5000);
const greatMazinger = new Robot('Sistema de monitoreo', 8000);

console.log('Nombre del sistema:', mazinger.nombre);
console.log('Energía del sistema:', mazinger.energia);

mazinger.atacar(3000, 1000);