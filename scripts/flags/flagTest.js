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
let seRespondio = 0;
let indexCorrecto;
let divCorrecto;
let divIncorrecto;
let divPreguntas;
let divElegidoIncorrecto;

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

// Crear 4 divs
for (let index = 0; index < 4; index++) {
    let div = document.createElement("div");    //Crea los div
    div.id = "pregunta" + index;     //Nombra la Clase del div
    div.className = "preguntas";
    div.onclick = () => responder(index);   //Crea la funcion onclick en el div
    document.body.appendChild(div);     // Añade los div al documento
}

// Boton de continuar
let divContinuar = document.createElement("div");
divContinuar.className = "continuar";
divContinuar.textContent = "continuar";
divContinuar.onclick = () => siguiente(seRespondio);
document.body.appendChild(divContinuar);

//Funcion de verificar si se le puede dar a siguiente
function siguiente(){
    if(seRespondio == 1){
        seRespondio = 0;
        divCorrecto.style.backgroundColor = 'lightgrey';
        nuevaPregunta();
    }
    else{
        alert("Debe responder")
    }
}

// Dice si la respuesta es correcta o incorrecta
function responder(index){
    if(seRespondio == 0){
        if (index == indexCorrecto) {
            respuestasCorrectas++;
            respuestasTotales++;
            contadorTotal.textContent = "Total: " + respuestasTotales + "/" + arrayPaises.length; //Declara contenido
            contadorCorrectas.textContent = "Correctas: " + respuestasCorrectas; //Declara contenido
            divCorrecto.style.backgroundColor = 'green';
        } else {
            respuestasIncorrectas++;
            respuestasTotales++;
            contadorTotal.textContent = "Total: " + respuestasTotales + "/" + arrayPaises.length; //Declara contenido
            contadorIncorrectas.textContent = "Incorrectas: " + respuestasIncorrectas; //Declara contenido
            divCorrecto.style.backgroundColor = 'green';
            document.getElementById('pregunta' + index).style.backgroundColor = 'red';
            }
        }
    else{
        alert("Ya has respondido")
    }
    seRespondio = 1;
}

//Nueva Pregunta
function nuevaPregunta() {
    if(arrayAbreviaturasUsar.length == 0){
        alert('Termino el juego')
    }
    // Reiniciar colores
    for (let i = 0; i < 4; i++) {
        document.getElementById('pregunta' + i).style.backgroundColor = 'grey';
    }

    //Elegimos correcto
    indexCorrecto = Math.floor(Math.random() * 4); //Elegimos de los div cual sera el correcto
    let indexPaisCorrecto = Math.floor(Math.random() * arrayAbreviaturasUsar.length); //Elegimos el index del diccionario el correcto
    let paisCorrecto = arrayAbreviaturasUsar[indexPaisCorrecto]; //Elegimos el pais
    arrayAbreviaturasUsar.splice(indexPaisCorrecto, 1); //Borra de la lista el usado

    // Mostrar el mes correcto
    divCorrecto = document.getElementById('pregunta' + indexCorrecto); //Configura el div correcto
    divCorrecto.textContent = todo[paisCorrecto]; //Pone el texto en el div
    img.src = "../flags/" + paisCorrecto + ".svg"
    console.log(img);
    console.log("Correcto: " + todo[paisCorrecto]) //Lo muestra por consola

    let listaPaisIncorrecto = [];

    for (let index = 0; index < 4; index++) {
        if (index === indexCorrecto) continue;

        let paisIncorrecto;
        do {
            paisIncorrecto = arrayAbreviaturas[Math.floor(Math.random() * arrayAbreviaturas.length)];
        } while (paisIncorrecto === paisCorrecto || listaPaisIncorrecto.includes(paisIncorrecto));

        listaPaisIncorrecto.push(paisIncorrecto);

        divIncorrecto = document.getElementById('pregunta' + index);
        divIncorrecto.textContent = todo[paisIncorrecto];
        console.log("Incorrecto: " + todo[paisIncorrecto]);
    }
}
nuevaPregunta();
