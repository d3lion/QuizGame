//Diccionario de paises
import { todo } from "./flags.js";

const arrayAbreviaturas = Object.keys(todo).map(clave => {
    return `${clave}`;
}) //Crear un array de abreviaturas

const arrayAbreviaturasUsar = Object.keys(todo).map(clave => {
    return `${clave}`;
}) //Crear un array de abreviaturas

const arrayPaises = Object.values(todo).map(valor => {
    return `${valor}`; //Crea un array de los nombres
})

//Declaraciones de variables
let respuestasCorrectas = 0;
let respuestasIncorrectas = 0;
let respuestasTotales = 0;

//Contador total
let contadorTotal = document.createElement("div"); //Crea elemento
contadorTotal.className = "contadorTotal";  //Nombra clase
contadorTotal.textContent = "Total: " + respuestasTotales + "/" + arrayPaises.length; //Declara contenido
document.body.appendChild(contadorTotal);   //Indexa elemento

//Contador correctas
let contadorCorrectas = document.createElement("div"); //Crea elemento
contadorCorrectas.className = "contadorCorrectas";  //Nombra clase
contadorCorrectas.textContent = "Correctas: " + respuestasCorrectas; //Declara contenido
document.body.appendChild(contadorCorrectas);   //Indexa elemento

//Contador incorrectas
let contadorIncorrectas = document.createElement("div");    //Crea elemento
contadorIncorrectas.className = "contadorIncorrectas";  //Nombra clase
contadorIncorrectas.textContent = "Incorrectas: " + respuestasIncorrectas; //Declara contenido
document.body.appendChild(contadorIncorrectas); //Indexa elemento

//Boton salir
let salir = document.createElement("a");
salir.href = "mainFlag.html"
salir.id = 'salir';
salir.textContent = 'Salir';
document.body.appendChild(salir);

//Se crea la imagen
let img = document.createElement('img');
img.alt="Hello";
document.body.appendChild(img);

// Crear input
let entrada = document.createElement("input");
entrada.type = "text";
entrada.id = "respuesta";
entrada.placeholder = "Ej. España"
document.body.appendChild(entrada)

// Boton de continuar
let divContinuar = document.createElement("div");
divContinuar.className = "continuar";
divContinuar.textContent = "continuar";
divContinuar.onclick = () => responder();
document.body.appendChild(divContinuar);

// Dice si la respuesta es correcta o incorrecta
function responder(){
    if(entrada.textContent != ""){
        if (entrada.textContent.toLowerCase == paisCorrecto) {
            respuestasCorrectas++;
            respuestasTotales++;
            contadorTotal.textContent = "Total: " + respuestasTotales + "/" + arrayPaises.length; //Declara contenido
            contadorCorrectas.textContent = "Correctas: " + respuestasCorrectas; //Declara contenido
        } else {
            respuestasIncorrectas++;
            respuestasTotales++;
            contadorTotal.textContent = "Total: " + respuestasTotales + "/" + arrayPaises.length; //Declara contenido
            contadorIncorrectas.textContent = "Incorrectas: " + respuestasIncorrectas; //Declara contenido
            }
        }
    else{
        alert("Debes escribir algo aunque sea una A")
    }
}

//Nueva Pregunta
function nuevaPregunta() {
    //Elegimos correcto
    let indexPaisCorrecto = Math.floor(Math.random() * arrayAbreviaturasUsar.length); //Elegimos el index del diccionario el correcto
    let paisCorrecto = arrayAbreviaturasUsar[indexPaisCorrecto]; //Elegimos el pais
    arrayAbreviaturasUsar.splice(indexPaisCorrecto, 1); //Borra de la lista el usado
    img.src = "../flags/" + paisCorrecto + ".svg"
    console.log("Correcto: " + todo[paisCorrecto]) //Lo muestra por consola
}
nuevaPregunta();
