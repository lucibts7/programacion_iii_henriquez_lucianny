const energiaRecibida="8500";
const recargaEnergia:number=1500;

//Conversion de string a numero usando parseInt
const energiaTotal=parseInt(energiaRecibida)+recargaEnergia;
console.log(`La energía total es: ${energiaTotal}`);

//Conversion de string a numero usando Number
const energiaTotalNumero=Number(energiaRecibida)+recargaEnergia;
console.log(`La energía total es: ${energiaTotalNumero}`);

//Otra forma de conversión usando el operador unario +
const energiaTotal2=+energiaRecibida+recargaEnergia;
console.log(`La energía total es: ${energiaTotal2}`);

//Conversion de numero a string usando toString
const energiaTotalString=energiaTotal.toString();
console.log(`La energía total como string es: ${energiaTotalString}`);

const energiaTotalString2="255.7";
const energiaTotalFloat=parseFloat(energiaTotalString2)+recargaEnergia;
console.log(`La energía total como float es: ${energiaTotalFloat}`);