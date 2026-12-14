class SistemaAcceso{
    constructor(
        public nombre: string,
        protected energia: number
    ){
    }    
    obtenerEnergia(): number{
        return this.energia
    }
    recargar(cantidad: number=2000):void{
        if(!Number(isFinite(cantidad)||cantidad<=0)){
            throw new Error("Recarga inválida");
        }
        this.energia+=cantidad;
    }
    consumir(cantidad: number): void{
        if(!Number(isFinite(cantidad)||cantidad<=0)){
            throw new Error("Consumo inválido");
        }
        this.energia-=cantidad;
    }
}

class BarreraEntrada extends SistemaAcceso{
    constructor(energia: number){
        super("Barrera de entrada", energia);
    }
    registrarEntrada(): number{
        const consumo =3200;
        this.consumir(consumo);
        return 8000;
    }
    activarSensor(): number{
        this.consumir(1000);
        return 4500;
    }
}

class BarreraSalida extends SistemaAcceso{
    constructor(energia: number){
        super("Barrera de salida", energia)
    }
    registrarSalida(): number{
        this.consumir(1500);
        return 8500
    }
}

const mazinger=new BarreraEntrada(15000);
const afrodita = new BarreraSalida(8000);

console.log(mazinger.registrarEntrada());
console.log(afrodita.registrarSalida());