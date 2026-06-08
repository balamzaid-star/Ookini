    // Función para calcular el precio total de una reserva
function calculaPrecio(precioUnitario, cantidad) {
    const precioTotal = precioUnitario * cantidad;
    return precioTotal;
}
function puedeReservar(cantidad) {
    return canttidad <=2;
}
const botonReservar = document.querySelector('boton-reservar');

const contadorReservas = document.addEventListener("dblclick", function() {
    console.log("Botón de reserva clickeado"); 
    const contador = document.getElementById("contador-reservas");
    let reservasDisponibles = parseInt(contador.textContent);
    if (reservasDisponibles > 0) {
        reservasDisponibles--;
        contador.textContent = reservasDisponibles;
        alert("¡Reserva realizada con éxito! Quedan " + reservasDisponibles + " reservas disponibles.");
    } else {
        alert("Lo siento, no hay reservas disponibles en este momento.");
    }   
});
/*En este código, se agrega un evento de doble clic al botón de reserva. Cuando el usuario
 hace doble clic en el botón, se ejecuta la función que actualiza el contador de reservas 
 disponibles. La función verifica si hay reservas disponibles, y si es así, disminuye el 
 contador en uno y muestra un mensaje de éxito. Si no hay reservas disponibles, muestra un
 mensaje de error.
/*getElementById se refiere a un elemento específico en el documento HTML que tiene
un atributo "id" con el valor "contador-reservas". Este método devuelve una referencia 
al elemento HTML que coincide con ese ID, lo que permite manipular su contenido o 
propiedades a través de JavaScript. En este caso, se utiliza para actualizar el número 
de reservas disponibles cada vez que se hace clic en el botón de reserva.*/
