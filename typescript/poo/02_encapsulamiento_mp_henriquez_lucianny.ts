class Estacionamiento {
    private espaciosOcupados: number;
    private capacidadMaxima: number;
    constructor(
        espaciosOcupados: number,
        capacidadMaxima: number
    ) {
        if (!Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(espaciosOcupados) ||
            espaciosOcupados > capacidadMaxima
        ) {
            throw new Error("Configuración de capacidad inválida");
        }
        this.espaciosOcupados = espaciosOcupados;
        this.capacidadMaxima = capacidadMaxima;
    }
    obtenerEspaciosOcupados(): number {
        return this.espaciosOcupados;
    }
    registrarVehiculos(cantidad: number): void {
        if (this.espaciosOcupados + cantidad > this.capacidadMaxima) {
            throw new Error("Capacidad máxima superada");
        }
        this.espaciosOcupados += cantidad;
    }
    retirarVehiculos(cantidad: number): void {
        if (cantidad > this.espaciosOcupados) {
            throw new Error("Cantidad de espacios ocupados insuficiente");
        }
        this.espaciosOcupados -= cantidad;
    }
}

const estacionamiento = new Estacionamiento(10000,15000);
try{
    estacionamiento.registrarVehiculos(3000);
    estacionamiento.retirarVehiculos(4000);
    console.log(estacionamiento.obtenerEspaciosOcupados())
}catch(error){
    if(error instanceof Error){
        console.log(error.message);
    }
};