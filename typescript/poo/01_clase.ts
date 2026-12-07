class Robot {
    nombre: string;
    energia: number;
    constructor(nombre: string, energia: number) {
        this.nombre = nombre;
        this.energia = energia; //aquí se programan las funciones de la clase, que son las acciones que puede realizar el robot
    }

    atacar(consumo: number, reserva: number): void {
        if (consumo > this.energia) {
            throw new Error('El consumo no puede ser mayor que la energía disponible');
        }
        this.energia -= consumo + reserva;
        console.log(`${this.nombre} ha atacado. Energía restante: ${this.energia} vatios`);
    }
}

const mazinger = new Robot('Mazinger Z', 7000);
const afrodita = new Robot('Afrodita A', 5000);
const greatMazinger = new Robot('Great Mazinger', 8000);

console.log('Nombre del robot:', mazinger.nombre);
console.log('Energía del robot:', mazinger.energia);

mazinger.atacar(3000, 1000); // Mazinger Z ataca con un consumo de 3000 vatios y una reserva de 1000 vatios
