const servicios = [
    {
        placa: "PBA-1234",
        marca: "Toyota",
        tipo: "estacionamiento",
        horas: 3,
        tarifaAdicional: 80
    },
    {
        placa: "PBC-5678",
        marca: "Chevrolet",
        tipo: "lavado",
        horas: 5,
        tarifaAdicional: 250
    },
    {
        placa: "PBD-9012",
        marca: "Kia",
        tipo: "estacionamiento",
        horas: 2,
        tarifaAdicional: 45
    },
    {
        placa: "PBE-3456",
        marca: "Hyundai",
        tipo: "reserva",
        horas: 8,
        tarifaAdicional: 400
    },
    {
        placa: "PBF-7890",
        marca: "Mazda",
        tipo: "lavado",
        horas: 2,
        tarifaAdicional: 0
    }
];

class ServicioEstacionamiento {
    public placa: string;
    public marca: string;
    public tipo: string;
    public horas: number;
    public tarifaAdicional: number;

    constructor(
        placa: string,
        marca: string,
        tipo: string,
        horas: number,
        tarifaAdicional: number
    ){
        this.placa = placa;
        this.marca = marca;
        this.tipo = tipo;
        this.horas = horas;
        this.tarifaAdicional=tarifaAdicional;
    }
    calcularManoObra(): number{
        let tarifa: number=0;
        switch(this.tipo){
            case "estacionamiento":
                tarifa=20;
                break;
            case "lavado":
                tarifa=20;
                break;
            case "reserva":
                tarifa=20;
                break;
            default:
                throw new Error("Servicio no válido");    
        }
        return this.horas * tarifa;
    }
    calcularSubTotal(): number{
        return this.tarifaAdicional + this.calcularManoObra()
    }
    calcularDescuento():number{
        const subtotal = this.calcularSubTotal();
        if (subtotal >= 500) {
            return subtotal * 0.15;
        }else if (subtotal >= 200) {
            return subtotal * 0.10;
        }else{
            return 0;
        }    
    }
    calcularIva(): number {
        const baseImponible = this.calcularSubTotal() - this.calcularDescuento();
        return baseImponible * 0.15;
    }
    calcularTotal(): number {
        return this.calcularSubTotal()-this.calcularDescuento()+this.calcularIva();
    }

}

const ordenes: ServicioEstacionamiento[]=servicios.map(
    servicio=> new ServicioEstacionamiento(
        servicio.placa,
        servicio.marca,
        servicio.tipo,
        servicio.horas,
        servicio.tarifaAdicional
    )
)

const facturas = ordenes.map(orden=>({
    placa: orden.placa,
    marca: orden.marca,
    tarifaAdicional: orden.tarifaAdicional,
    manoObra: orden.calcularManoObra(),
    subTotal: orden.calcularSubTotal(),
    descuento: orden.calcularDescuento(),
    iva: orden.calcularIva(),
    total: orden.calcularTotal()
}));

console.table(facturas);

let contador:number=1;
let totalFacturasFor: number=0;
let objetoMayor: any;

for (let factura of facturas){
    console.log("Numero: ", contador)
    console.log("placa: ", factura.placa);
    console.log("marca: ", factura.marca);
    console.log("Tarifa adicional: ", factura.tarifaAdicional);
    console.log("Costo del servicio: ", factura.manoObra);
    console.log("SubTotal: ", factura.subTotal);
    console.log("Descuento: ", factura.descuento);
    console.log("Total: ", factura.total);
    contador++;
    totalFacturasFor+=factura.total;
    if((objetoMayor && factura.total > objetoMayor.total) || !objetoMayor){
        objetoMayor = factura;
    }
} 
const totalFacturas=facturas.reduce((acumulador, factura)=>acumulador+factura.total, 0);
console.log("Total de facturas: ", totalFacturas.toFixed(2));
console.log("Total de facturas con For: ", totalFacturasFor.toFixed(2));
const promedioFacturacion: number=totalFacturas/facturas.length;
console.log(`Promedio: ${promedioFacturacion.toFixed(2)}` )
const mayorFactura = facturas.reduce((mayor,actual)=>{
    if(actual.total>mayor.total){
        return actual;
    }else{
        return mayor;
    }
})
console.log("Factura con mayor monto: Placa: ", mayorFactura.placa, "Marca: ", mayorFactura.marca);
console.log("Factura con mayor monto for: Placa: ", objetoMayor.placa, "Marca: ", objetoMayor.marca);

let contadorEstacionamiento : number=0;
let contadorLavado : number=0;
let contadorReserva : number=0;

for(let servicio of servicios){
    if(servicio.tipo=="estacionamiento"){
        contadorEstacionamiento++;
    }else if(servicio.tipo=="lavado"){
        contadorLavado++;
    }else if(servicio.tipo=="reserva"){
        contadorReserva++;
    }
}

console.log("Total de servicios de estacionamiento ",contadorEstacionamiento);
console.log("Total de servicios de lavado ",contadorLavado);
console.log("Total de servicios de reserva ",contadorReserva);

let vehiculosDescuentos:any[]=facturas.filter(factura=>factura.descuento>0);
const reporteDescuento: any []= vehiculosDescuentos.map(
    factura=>({
        placa: factura.placa,
        marca: factura.marca,
        descuento: factura.descuento
    })
)
console.table(reporteDescuento);