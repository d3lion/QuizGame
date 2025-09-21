let cajaJuego = document.createElement('div')
cajaJuego.id = 'cajaJuego'
document.body.appendChild(cajaJuego)

for (let i = 0; i < 20; i++) {
    for (let x = 0; x < 10; x++) {
        let BloqueTetris = document.createElement('div');
        BloqueTetris.id = i + "" + x;
        BloqueTetris.className = 'bloque';
        cajaJuego.appendChild(BloqueTetris);
    }
}

let scoreboard = document.createElement('div')
scoreboard.textContent = 'Score: '
scoreboard.id = 'scoreboard'
document.body.appendChild(scoreboard)
let inicio = Date.now();

let cuadrado = [5,6,15,16]
let piezaLarga = [5,15,25,35]
let piezaT = [5,14,15,16]
let S = [6,7,16,15]
let Z = [4,5,15,16]
let L = [5,15,25,26]
let J = [5,15,25,24]

async function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function introducirFichaTest(ficha) {
    // Pintar ficha inicial
    for (let coordenada of ficha) {
        let id = coordenada < 10 ? '0' + coordenada : '' + coordenada;
        let bloque = document.getElementById(id);
        bloque.style.backgroundColor = 'orange';
    }

    // Simular caída
    for (let altura = 0; altura < 18; altura++) {
        console.log('Altura:', altura);

        // Limpiar color anterior (opcional si quieres simular movimiento)
        for (let coordenada of ficha) {
            let id = coordenada < 10 ? '0' + coordenada : '' + coordenada;
            let bloque = document.getElementById(id);
            bloque.style.backgroundColor = ''; // limpia color
        }

        // Mover ficha hacia abajo
        for (let i = 0; i < ficha.length; i++) {
            ficha[i] += 10;
        }

        // Pintar nueva posición
        for (let coordenada of ficha) {
            let id = coordenada < 10 ? '0' + coordenada : '' + coordenada;
            let bloque = document.getElementById(id);
            bloque.style.backgroundColor = 'orange';
        }

        await delay(1000); // Espera 1 segundo
    }
}



introducirFichaTest(piezaT);


function introducirFicha(ficha){
  let intervalo = setInterval(() => {
    let ahora = Date.now();
    let segundos = Math.floor(((ahora - inicio) / 1000).toFixed(1));
    console.log(`Han pasado ${segundos} segundos`);
    let bloque = document.getElementById(segundos + '' + 5)
    bloque.style.backgroundColor = 'orange'

    if (segundos >= 20) clearInterval(intervalo); // parar después de 5 segundos
    }, 100);
}


