console.log("V60")
console.log("Kyoto drip")
console.log("Syphon")
console.log("Prensa francesa")

//lista de métodos de preparación
const metodos = ["V60", "Kyoto drip", "Syphon", "Prensa francesa"];

for (const metodo of metodos) {
    console.log(metodo);
}
console.log("fin de la lista de métodos de preparación")

//lista de precios
const reservasDelDia = [2,1,2,1,2];
let totalReservas = 0;

for (const reserva of reservasDelDia) {
    totalReservas += reserva;
}
console.log("Total de reservas del día:", totalReservas);