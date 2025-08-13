const preguntas = [
    {pregunta: "¿Cómo se llama el Personaje Principal de la pelicula?", respuesta: "Harry Potter"},
    {pregunta: "¿En cuál casa de Howards queda Harry Potter?", respuesta: "Gryffindor"},
    {pregunta: "¿Cual es el nombre del modelo de la escoba que le regalan a Harry es su primer año?", respuesta: "Nimbus 2000"}
]

let i = 0;
let puntaje = 0;

const preguntadom = document.getElementById("preguntas")
const respuestadom = document.getElementById("respuestas")
const buttondom =document.getElementById("responder")
const resultadodom = document.getElementById("resultado")
const puntajedom = document.getElementById("puntaje")

function mostrar()
{
    if (i <preguntas.length)
    {
        preguntadom.textContent = preguntas[i].pregunta; 
        respuestadom.value = "";
        respuestadom.focus();}
        else{
            finalizarjuego();
        }
        
}
function verificar(){

const respuestaUsuario = respuestadom.value.toLowerCase().trim();
const respuestaCorrecta = preguntas[i].respuesta.toLowerCase().trim();


if (respuestaUsuario == respuestaCorrecta ){
    resultadodom.textContent= "Correcto!";
    puntaje++;
}
else{ 
    resultadodom.innerHTML = `Incorrecto. La respuesta era: ${respuestaCorrecta}`;
}

i++;
actualizacionPuntaje();
guardarEnLocalStorage(); 

setTimeout(mostrar, 1000);
}

function actualizacionPuntaje(){
    puntajedom.textContent = "puntaje: "+ puntaje + "de " + preguntas.length; }

function guardarEnLocalStorage(){

    localStorage.setItem("puntajee de la triviaa", puntaje);

}

function finalizarjuego(){
    preguntadom.innerHTML = "Juego Terminado!";
    respuestadom.style.display = "none";
    buttondom.style.display = "none";
    resultadodom.textContent = "Tu puntaje final es: " + puntaje + "de " + preguntas.length;
    puntajedom.className = "puntajeFinal";

}

buttondom.addEventListener ("click", verificar);

respuestadom.addEventListener ("keydown", (e) => {
    if (e.key === "Enter")
{
    verificar();
}}) 


mostrar();
actualizacionPuntaje();









