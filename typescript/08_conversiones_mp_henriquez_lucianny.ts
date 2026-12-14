const energiaRecibida="10500";
const recargaEnergia:number=3500;

const energiaTotal=parseInt(energiaRecibida)+recargaEnergia;
console.log(`El total de espacios registrados es: ${energiaTotal}`);

const energiaTotalNumero=Number(energiaRecibida)+recargaEnergia;
console.log(`El total de espacios registrados es: ${energiaTotalNumero}`);

const energiaTotal2=+energiaRecibida+recargaEnergia;
console.log(`El total de espacios registrados es: ${energiaTotal2}`);

const energiaTotalString=energiaTotal.toString();
console.log(`El total de espacios como string es: ${energiaTotalString}`);

const energiaTotalString2="255.7";
const energiaTotalFloat=parseFloat(energiaTotalString2)+recargaEnergia;
console.log(`El total de espacios como float es: ${energiaTotalFloat}`);