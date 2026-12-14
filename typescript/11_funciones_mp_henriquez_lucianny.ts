function calcularConsumo(potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const potenciaMotor: number = 150;
const tiempoVuelo: number = 2;
const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);
console.log(`El costo total del estacionamiento es: ${consumoTotal} dólares`);

function calcularPotenciaEfectiva(
potenciaNominal: number, eficiencia: number, perdidas: number): number {
return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200;
const eficiencia: number = 0.85;
const perdidas: number = 10;
const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`El valor efectivo del servicio es: ${potenciaEfectiva} dólares`);

function puedeAtacar(
energia:number, consumo:number, reserva:number, temperatura:number, incrementoTecnico:number):boolean{
    const energiaDisponible:number=energia-consumo;
    return energiaDisponible>=reserva && temperatura<=100+incrementoTecnico;
}

const autorizado:boolean=puedeAtacar(7000, 3000, 1000, 90, 5);
console.log(`¿El ingreso del vehículo está autorizado? ${autorizado ? "Sí" : "No"}`);

function calcularBalance(produccion:number, consumo:number, horas:number):
{
    balancePorHora:number,
    balanceTotal:number
    superavit:boolean
} {
    const balancePorHora:number=produccion-consumo;
    const balanceTotal:number=balancePorHora*horas;
    const superavit:boolean=produccion>consumo;
    return { balancePorHora, balanceTotal, superavit };
}

const balance=calcularBalance(1000,800,24);
console.log(`Balance por hora: ${balance.balancePorHora} dólares. Balance total: ${balance.balanceTotal} dólares, Superávit: ${balance.superavit ? "Sí" : "No"}`);

interface EstadoVuelo {
    energia:number;
    consumo:number;
    reserva:number;
    temperatura:number;
    incrementoTecnico:number;
}

function evaluarEstadoVuelo(estado:EstadoVuelo): string {
    const {energia, consumo, reserva, temperatura, incrementoTecnico}=estado;
    const puedeAtacar=energia- consumo>= reserva && temperatura<=100+incrementoTecnico;
    if(puedeAtacar){
        return "Estacionamiento seguro y listo para recibir vehículos";
    }else{
        return "Alerta de capacidad o temperatura, no se pueden recibir vehículos";
    }
}

const estadoActual: EstadoVuelo = {
    energia: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};

const mensajeEstado=evaluarEstadoVuelo(estadoActual);
console.log(`Estado del estacionamiento: ${mensajeEstado}`);