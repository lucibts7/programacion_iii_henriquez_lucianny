class SistemaAcceso{
    constructor(
        public nombre: string,
        protected energia: number
    ){

    }
    obtenerEnergia(): number{
        return this.energia;
    }
    recargar(cantidad: number=2000): void{
        if(!Number.isFinite(cantidad) || cantidad<=0){
            throw new Error("Recarga invalida");
        }
        this.energia+= cantidad;
    }
    consumirEnergia(cantidad: number=2000): void{
        if(!Number.isFinite(cantidad) || cantidad<=0){
            throw new Error("Consumo invalido");
        }
        this.energia-= cantidad;
    }
    procesarVehiculos(): number{
        this.consumirEnergia(500);
        return 1000;
    }
}

class BarreraEntrada extends SistemaAcceso{
    constructor(energia: number){
        super("Barrera de entrada", energia);
    }
    activarSensor(): number{
        this.consumirEnergia(1000);
        return 4500;
    }
    override procesarVehiculos(): number{
        this.consumirEnergia(4000);
        return 7000;
    }
}

class BarreraSalida extends SistemaAcceso{
    constructor(energia: number){
        super("Barrera de salida", energia);
    }
    activarMecanismo(): number{
        this.consumirEnergia(1500);
        return 8500;
    }
    override procesarVehiculos(): number{
        this.consumirEnergia(3000);
        return 5000;
    }
}

const mazinger = new BarreraEntrada(15000);
const afrodita = new BarreraSalida(8000);
console.log(mazinger.procesarVehiculos());
console.log(afrodita.procesarVehiculos());

