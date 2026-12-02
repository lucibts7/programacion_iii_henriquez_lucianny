const potenciaOfensiva: number = 80;
const resistenciaBlindaje: number = 60;
const proximidad:number = 70;

const nivelAmenaza: number = potenciaOfensiva + resistenciaBlindaje + proximidad;

let clasificacion:"Baja" | "Media" | "Alta"| "Crítica";

if(nivelAmenaza<100){
    clasificacion="Baja";
}else if(nivelAmenaza>=100 && nivelAmenaza<200){
    clasificacion="Media";
}else if(nivelAmenaza>=200 && nivelAmenaza<300){
    clasificacion="Alta";
}else{
    clasificacion="Crítica";
}

console.log(`El nivel de amenaza es: ${nivelAmenaza}, Clasificación: ${clasificacion}`);

let energia:number=7000;
const consumoVuelo:number=3000;
const reservaEnergia:number=1000;

const estadoVuelo:string=energia-consumoVuelo>=reservaEnergia
    ? "Vuelo seguro" 
    : "Alerta: Energía insuficiente";
console.log(`Estado del vuelo: ${estadoVuelo}`);

const produccionSensor:number|null=null; // Simulando que el sensor no ha producido datos
const produccionEmergencia:number=1500;

const produccionEstimada:number=produccionSensor??produccionEmergencia;
console.log(`Producción estimada: ${produccionEstimada}`);