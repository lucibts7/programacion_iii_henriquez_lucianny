console.log('Iniciando sistema de estacionamiento...');
try{
    const lectura='{"espacios": }';
    const datos=JSON.parse(lectura);
    console.log('Datos leídos correctamente:', datos);
}catch(error){
    console.error('Error al leer los datos:', error);
}finally{
    console.log('Finalizando sistema de estacionamiento');
}
console.log('Sistema de estacionamiento finalizado');

function calcularEspaciosRestantes(espacios: number, ocupacion: number, reserva: number): number {
    if (ocupacion > espacios) {
        throw new Error('La ocupación no puede ser mayor que los espacios disponibles');
    }
    return espacios - ocupacion - reserva;
}

try {
    const espaciosRestantes = calcularEspaciosRestantes(7000, 13000, 1000);
    console.log(`Espacios restantes: ${espaciosRestantes}`);
} catch (error) {
    console.error('Error al calcular los espacios restantes:', error);
}