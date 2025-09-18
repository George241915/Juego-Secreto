let numeroSecreto = 0;
let intentos = 0;
let numerosSorteados = [];
let numeroMaximo = 10;
let numIntentosMaximo = 3;



function asignarTextoElemento(elemento, texto) {
   let elementoHTML = document.querySelector(elemento);
   elementoHTML.innerHTML = texto;
   return;
}
function verificarIntento() {
   let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
   if (intentos === numIntentosMaximo) {
      asignarTextoElemento('p', 'Se acabaron los intentos, juega nuevamente');
      document.getElementById('reiniciar').removeAttribute('disabled');
      document.querySelector('#intentar').setAttribute('disabled', 'true');
      limpiarCaja();
   } else {
      if (numeroUsuario === numeroSecreto) {
         asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
         document.getElementById('reiniciar').removeAttribute('disabled');
      } else {
         //El usuario no acerto
         if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
         } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
         }
         intentos++;
         limpiarCaja();
      }
   }

   return;
}


function limpiarCaja() {
   document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
   // Si el numero generado esta incluido ne la lista 
   console.log(numeroGenerado);
   console.log(numerosSorteados);
   // preguntar si ya sorteamos todos los numeros
   if (numerosSorteados.length == numeroMaximo) {
      asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
   } else {
      if (numerosSorteados.includes(numeroGenerado)) {
         return generarNumeroSecreto();
      } else {
         numerosSorteados.push(numeroGenerado);
         return numeroGenerado;
      }
   }
}

function condicionesIniciales() {
   asignarTextoElemento('h1', 'Juego del número secreto');
   asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
   numeroSecreto = generarNumeroSecreto();
   intentos = 1;

}
function reiniciarJuego() {
   //limpiar caja
   limpiarCaja();
   //Iniciar condiciones inciales
   condicionesIniciales();
   // Deshabilitar Boton
   document.querySelector('#reiniciar').setAttribute('disabled', 'true');
   document.getElementById('intentar').removeAttribute('disabled');
}

condicionesIniciales();