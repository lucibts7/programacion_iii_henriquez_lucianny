const estacionamiento: number = 80;
const resistencia: number = 60;
const proximidad:number = 70;

const nivel: number = estacionamiento + resistencia + proximidad;

let clasificacion:"Baja" | "Media" | "Alta"| "Crítica";

if(nivel<100){
    clasificacion="Baja";
}else if(nivel>=100 && nivel<200){
    clasificacion="Media";
}else if(nivel>=200 && nivel<300){
    clasificacion="Alta";
}else{
    clasificacion="Crítica";
}

console.log(`El nivel de ocupación es: ${nivel}, Clasificación: ${clasificacion}`);

let energia:number=9000;
const consumo:number=5000;
const reserva:number=2000;

const estado:string=energia-consumo>=reserva
    ? "Estacionamiento disponible" 
    : "Alerta: Espacios insuficientes";
console.log(`Estado del estacionamiento: ${estado}`);

const produccionSensor:number|null=null;
const produccionEmergencia:number=1500;

const produccionEstimada:number=produccionSensor??produccionEmergencia;
console.log(`Cantidad estimada de espacios disponibles: ${produccionEstimada}`);