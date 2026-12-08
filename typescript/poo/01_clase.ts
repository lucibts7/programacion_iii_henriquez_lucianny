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

class BestiaMecanica {
    nombre: string;
    energia: number;
    temperatura: number;
    piloto?: string|null;
    constructor(
        nombre: string, 
        energia: number=40,
        temperatura: number=48,
        piloto?: string
    ){
        this.nombre = nombre;
        this.energia = energia;
        this.temperatura = temperatura;
        this.piloto = piloto ?? null;
    }
    puedeAtacar(): void {
        if(this.energia>80 && this.temperatura<50){
            console.log("Preparado para atacar.");
        }
    }
    obtenerPiloto(): string {
        return this.piloto ?? "No hay piloto asignado.";
    }
}

const bestia1:BestiaMecanica = new BestiaMecanica("K-78", 100, 50);
bestia1.puedeAtacar();
console.log(bestia1.obtenerPiloto());
const bestia2:BestiaMecanica = new BestiaMecanica("K-79");
bestia2.puedeAtacar();
console.log(bestia2.obtenerPiloto()); 