alert("hola, mundo JS")

const sectionSeleccionarAtaque = document.getElementById('seleccionar-ataque')
const sectionReiniciar = document.getElementById('reiniciar')
const botonMascotaJugador = document.getElementById('boton-mascota')
const botonReiniciar = document.getElementById('boton-reiniciar')

const sectionSeleccionarMascota = document.getElementById('seleccionar-mascota')

const spanMascotaJugador = document.getElementById('mascota-jugador')

const spanMascotaEnemigo = document.getElementById('mascota-enemigo')

const spanVidasJugador = document.getElementById('vidas-jugador')
const spanVidasEnemigo = document.getElementById('vidas-enemigo')

const sectionMensajes = document.getElementById('resultado')
const ataquesDelJugador = document.getElementById('ataques-del-jugador')
const ataquesDelEnemigo = document.getElementById('ataques-del-enemigo')
const contenedorTarjetas = document.getElementById('contenedorTarjetas')
const contenedorAtaques = document.getElementById('contenedorAtaques')

const sectionVerMapa = document.getElementById('ver-mapa')
const mapa = document.getElementById('mapa')

let jugadorId = null
let enemigoId = null
let mokepones = []
let mokeponesEnemigos = []
let ataqueJugador = []
let ataqueEnemigo = []
let cantidadLuchas
let ataqueEnVivoJugador = []
let ataqueEnVivoEnemigo = []
let opcionDeMokepones
let tipoJugador
let tipoEnemigo
let inputHipodoge
let inputCapipepo
let inputRatigueya
let inputTucapalma
let inputPydos
let inputLangostelvis
let mascotaJugador
let mascotaJugadorObjeto
let ataquesMokepon
let ataquesMokeponEnemigo
let botones = []
let victoriasJugador = 0
let victoriasEnemigo = 0
let lienzo = mapa.getContext("2d")
let intervalo
let mapaBackgroung = new Image()
mapaBackgroung.src = './assets/mokemap.png'
let alturaQueBuscamos
let anchoDelMapa = window.innerWidth - 20
const anchoMaximoDelMapa = 350

if (anchoDelMapa > anchoMaximoDelMapa) {
    anchoDelMapa = anchoMaximoDelMapa - 20
}

alturaQueBuscamos = anchoDelMapa * 350 / 570

mapa.width = anchoDelMapa
mapa.height = alturaQueBuscamos

class Mokepon {
    constructor(nombre, foto, vida, tipo, fotoMapa, ancho = 50, alto = 50, id = null) {
        this.id = id
        this.nombre = nombre
        this.foto = foto
        this.vida = vida
        this.ataques = []
        this.tipo = tipo
        this.ancho = ancho
        this.alto = alto
        this.x = aleatorio(0, mapa.width - this.ancho)
        this.y = aleatorio(0, mapa.height - this.alto)
        this.mapaFoto = new Image()
        this.mapaFoto.src = fotoMapa
        this.velocidadX = 0
        this.velocidadY = 0
    }
    
    pintarMokepon() {
        lienzo.drawImage(
            this.mapaFoto,
            this.x,
            this.y,
            this.ancho,
            this.alto
        )
    }
}

let hipodoge = new Mokepon('Hipodoge', './assets/hipodoge.png', 5, 'Agua', './assets/hipodogemapa.png', 35, 35)

let capipepo = new Mokepon('Capipepo', './assets/capipepo.png', 5, 'Tierra', './assets/capipepomapa.png', 35, 35)

let ratigueya = new Mokepon('Ratigueya', './assets/ratigueya.png', 5, 'Fuego', './assets/ratigueyamapa.png', 35, 35)

let tucapalma = new Mokepon('Tucapalma', './assets/tucapalma.png', 5, 'Agua', './assets/tucapalmamapa.png', 38.5, 38.5)

let pydos = new Mokepon('Pydos', './assets/pydos.png', 5, 'Tierra', './assets/pydosmapa.png', 38.5, 38.5)

let langostelvis = new Mokepon('Langostelvis', './assets/langostelvis.png', 5, 'Fuego', './assets/langostelvismapa.png', 35, 35)

const HIPODOGE_ATAQUES = [
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
]

const CAPIPEPO_ATAQUES = [
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
]

const RATIGUEYA_ATAQUES = [
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
]

const TUCAPALMA_ATAQUES = [
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
]

const PYDOS_ATAQUES = [
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
]

const LANGOSTELVIS_ATAQUES = [
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
    { nombre: 'Fuego 🔥', id: 'boton-fuego' },
    { nombre: 'Agua 💧', id: 'boton-agua' },
    { nombre: 'Tierra 🌱', id: 'boton-tierra' },
]

hipodoge.ataques.push(...HIPODOGE_ATAQUES)

capipepo.ataques.push(...CAPIPEPO_ATAQUES)

ratigueya.ataques.push(...RATIGUEYA_ATAQUES)

tucapalma.ataques.push(...TUCAPALMA_ATAQUES)

pydos.ataques.push(...PYDOS_ATAQUES)

langostelvis.ataques.push(...LANGOSTELVIS_ATAQUES)

mokepones.push(hipodoge,capipepo,ratigueya,tucapalma,pydos,langostelvis)

function iniciarJuego() {
    
    sectionSeleccionarAtaque.style.display = 'none'
    sectionVerMapa.style.display = 'none'
    mokepones.forEach((mokepon) => {
        opcionDeMokepones = `
        <input type="radio" name="mascota" id=${mokepon.nombre} />
            <label class="tarjeta-de-mokepon" for=${mokepon.nombre}>
                <p>${mokepon.nombre}</p>
                <img src=${mokepon.foto} alt=${mokepon.nombre}>
            </label>
        `
        contenedorTarjetas.innerHTML += opcionDeMokepones

        inputHipodoge = document.getElementById('Hipodoge')
        inputCapipepo = document.getElementById('Capipepo')
        inputRatigueya = document.getElementById('Ratigueya')
        inputTucapalma = document.getElementById('Tucapalma')
        inputPydos = document.getElementById('Pydos')
        inputLangostelvis = document.getElementById('Langostelvis')
    })
    sectionReiniciar.style.display = 'none'
    botonMascotaJugador.addEventListener('click', seleccionarMascotaJugador)
    botonReiniciar.addEventListener('click', reiniciarJuego)
    unirseAlJuego()
}

function unirseAlJuego() {
    fetch("http://192.168.10.16/unirse")
        .then(function (res) {
            if (res.ok) {
                res.text()
                    .then(function (respuesta) {
                        console.log(respuesta);
                        jugadorId = respuesta
                    })
            }
        })
}
    
function seleccionarMascotaJugador() {

    if (inputHipodoge.checked) {
        spanMascotaJugador.innerHTML = inputHipodoge.id
        mascotaJugador = inputHipodoge.id
    } else if (inputCapipepo.checked) {
        spanMascotaJugador.innerHTML = inputCapipepo.id
        mascotaJugador = inputCapipepo.id
    } else if(inputRatigueya.checked) {
        spanMascotaJugador.innerHTML = inputRatigueya.id
        mascotaJugador = inputRatigueya.id
    } else if(inputTucapalma.checked) {
        spanMascotaJugador.innerHTML = inputTucapalma.id
        mascotaJugador = inputTucapalma.id
    } else if(inputPydos.checked) {
        spanMascotaJugador.innerHTML = inputPydos.id
        mascotaJugador = inputPydos.id
    } else if(inputLangostelvis.checked) {
        spanMascotaJugador.innerHTML = inputLangostelvis.id
        mascotaJugador = inputLangostelvis.id
    } 
    else {
        alert('Selecciona una mascota')
        return
    }

    sectionSeleccionarMascota.style.display = 'none'

    seleccionarMokepon(mascotaJugador)

    sectionVerMapa.style.display = 'flex'
    iniciarMapa ()
}

function seleccionarMokepon(mascotaJugador) {
    fetch(`http://192.168.10.16/mokepon/${jugadorId}`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            mokepon: mascotaJugador
        })  
    })
}

function iniciarMapa () {
  
    mascotaJugadorObjeto = obtenerObjetoMascota (mascotaJugador)
    intervalo = setInterval(pintarCanvas, 50)

    window.addEventListener('keydown', sePresionoUnaTecla)

    window.addEventListener('keyup', detenerMovimiento)
    
}

function obtenerObjetoMascota () {
    for (let i = 0; i < mokepones.length; i++) {
        if (mascotaJugador == mokepones[i].nombre) {
        return mokepones[i]
        }
    }
}

function pintarCanvas() {
    mascotaJugadorObjeto.x = mascotaJugadorObjeto.x + mascotaJugadorObjeto.velocidadX
    mascotaJugadorObjeto.y = mascotaJugadorObjeto.y + mascotaJugadorObjeto.velocidadY
    lienzo.clearRect(0, 0, mapa.width, mapa.height)
    lienzo.drawImage(
        mapaBackgroung,
        0,
        0,
        mapa.width,
        mapa.height,
    )
    mascotaJugadorObjeto.pintarMokepon()

    enviarPosicion(mascotaJugadorObjeto.x, mascotaJugadorObjeto.y)

        mokeponesEnemigos.forEach(function (mokepon) {
            mokepon.pintarMokepon()
            if (mokepon.velocidadX ==0 || mokepon.velocidadY ==0) {
                revisarColision(mokepon)
            }
        })
}

function enviarPosicion (x, y) {
    fetch(`http://192.168.10.16/mokepon/${jugadorId}/posicion`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            x,
            y
        })
    })
    .then(function (res) {
        if (res.ok) {
            res.json()
                .then(function ({ enemigos }) {
                    console.log(enemigos)
                    
                    mokeponesEnemigos = enemigos.map(function (enemigo) {
                        let mokeponEnemigo = null
                        const mokeponNombre = enemigo.mokepon.nombre || ""
                        if (mokeponNombre === "Hipodoge") {
                            mokeponEnemigo = new Mokepon('Hipodoge', './assets/hipodoge.png', 5, 'Agua', './assets/hipodogemapa.png', 35, 35, enemigo.id)
                        } else if (mokeponNombre === "Capipepo") {
                            mokeponEnemigo = new Mokepon('Capipepo', './assets/capipepo.png', 5, 'Tierra', './assets/capipepomapa.png', 35, 35, enemigo.id)
                        } else if (mokeponNombre === "Ratigueya") {
                            mokeponEnemigo = new Mokepon('Ratigueya', './assets/ratigueya.png', 5, 'Fuego', './assets/ratigueyamapa.png', 35, 35, enemigo.id)
                        } else if (mokeponNombre === "Tucapalma") {
                            mokeponEnemigo = new Mokepon('Tucapalma', './assets/tucapalma.png', 5, 'Agua', './assets/tucapalmamapa.png', 38.5, 38.5, enemigo.id)
                        } else if (mokeponNombre === "Pydos") {
                            mokeponEnemigo = new Mokepon('Pydos', './assets/pydos.png', 5, 'Tierra', './assets/pydosmapa.png', 38.5, 38.5, enemigo.id)
                        } else if (mokeponNombre === "Langostelvis") {
                            mokeponEnemigo = new Mokepon('Langostelvis', './assets/langostelvis.png', 5, 'Fuego', './assets/langostelvismapa.png', 35, 35, enemigo.id)
                        }

                        mokeponEnemigo.x = enemigo.x
                        mokeponEnemigo.y = enemigo.y

                        mokeponEnemigo.velocidadX = enemigo.velocidadX
                        mokeponEnemigo.velocidadY = enemigo.velocidadX

                        return mokeponEnemigo
                    })
                   
                })
        }
    })
}

function revisarColisionInicial (enemigoIn) {
    
    const arribaEnemigoIn = enemigoIn.y
    const abajoEnemigoIn = enemigoIn.y + enemigoIn.alto
    const derechaEnemigoIn = enemigoIn.x + enemigoIn.ancho
    const izquierdaEnemigoIn = enemigoIn.x

    const arribaMascota = mascotaJugadorObjeto.y
    const abajoMascota = mascotaJugadorObjeto.y + mascotaJugadorObjeto.alto
    const derechaMascota = mascotaJugadorObjeto.x + mascotaJugadorObjeto.ancho
    const izquierdaMascota = mascotaJugadorObjeto.x

    if (
        abajoMascota > arribaEnemigoIn &&
        arribaMascota < abajoEnemigoIn &&
        derechaMascota > izquierdaEnemigoIn &&
        izquierdaMascota < derechaEnemigoIn
    ) {
        const dimensionIzquierdaEnemigo = enemigoIn.x
        const dimensionDerechaEnemigo = anchoDelMapa - enemigoIn.x - enemigoIn.ancho
        const dimensionArribaEnemigo = enemigoIn.y
        const dimensionAbajoEnemigo = alturaQueBuscamos - enemigoIn.y - enemigoIn.alto

        if(dimensionIzquierdaEnemigo <= dimensionDerechaEnemigo && dimensionIzquierdaEnemigo <= dimensionArribaEnemigo 
            && dimensionIzquierdaEnemigo <= dimensionAbajoEnemigo) {
            enemigoIn.x = enemigoIn.x + enemigoIn.ancho*2
        } else if (dimensionDerechaEnemigo <= dimensionIzquierdaEnemigo && dimensionDerechaEnemigo <= dimensionArribaEnemigo 
            && dimensionDerechaEnemigo <= dimensionAbajoEnemigo) {
            enemigoIn.x = enemigoIn.x - enemigoIn.ancho*2
        } else if (dimensionArribaEnemigo <= dimensionIzquierdaEnemigo && dimensionArribaEnemigo <= dimensionDerechaEnemigo 
            && dimensionArribaEnemigo <= dimensionAbajoEnemigo) {
            enemigoIn.y = enemigoIn.y + enemigoIn.alto*2
        } else {
            enemigoIn.y = enemigoIn.y - enemigoIn.alto*2
        }
    } else {
        return
    }
}

function moverDerecha() {
    mascotaJugadorObjeto.velocidadX = 5
}

function moverIzquierda() {
    mascotaJugadorObjeto.velocidadX = -5
}

function moverAbajo() {
    mascotaJugadorObjeto.velocidadY = 5
}

function moverArriba() {
    mascotaJugadorObjeto.velocidadY = -5
}

function detenerMovimiento() {
    mascotaJugadorObjeto.velocidadX = 0
    mascotaJugadorObjeto.velocidadY = 0
}

function sePresionoUnaTecla (event) {
    switch (event.key) {
        case 'ArrowUp':
            moverArriba()
            break
        case 'ArrowDown':
            moverAbajo()
            break
        case 'ArrowLeft':
            moverIzquierda()
            break
        case 'ArrowRight':
            moverDerecha()
            break
        default:
            break
    }
}

function revisarColision(enemigo) {
    const arribaEnemigo = enemigo.y
    const abajoEnemigo = enemigo.y + enemigo.alto
    const derechaEnemigo = enemigo.x + enemigo.ancho
    const izquierdaEnemigo = enemigo.x

    const arribaMascota= mascotaJugadorObjeto.y
    const abajoMascota= mascotaJugadorObjeto.y + mascotaJugadorObjeto.alto
    const derechaMascota= mascotaJugadorObjeto.x + mascotaJugadorObjeto.ancho
    const izquierdaMascota= mascotaJugadorObjeto.x

    if (
        abajoMascota < arribaEnemigo ||
        arribaMascota > abajoEnemigo ||
        derechaMascota < izquierdaEnemigo ||
        izquierdaMascota > derechaEnemigo
    ) {
        return
    }

    detenerMovimiento()
    clearInterval(intervalo)
    console.log('se detectó una colisión')
    enemigoId = enemigo.id
    sectionSeleccionarAtaque.style.display = 'flex'
    sectionVerMapa.style.display = 'none'
    seleccionarMascotaEnemigo(enemigo)
}

function seleccionarMascotaEnemigo (enemigo) {
        
    spanMascotaEnemigo.innerHTML = enemigo.nombre
    ataquesMokeponEnemigo = enemigo.ataques
    tipoEnemigo = enemigo.tipo
    
    console.log(ataquesMokeponEnemigo)

    extraerAtaques (mascotaJugador)
}

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function extraerAtaques (mascotaJugador) {
    let ataques
    let tipoJugador
    for (let i = 0; i < mokepones.length; i++) {
        if (mascotaJugador == mokepones[i].nombre) {
        ataques = mokepones[i].ataques
        tipoJugador = mokepones[i].tipo
        }
    }

    if (tipoJugador == tipoEnemigo) {
        console.log('igual')
        cantidadLuchas = 5
    } else if (tipoJugador == 'Agua' && tipoEnemigo == 'Fuego') {
        ataques.push(
            { nombre: 'Agua 💧', id: 'boton-agua' },
        )
        ataquesMokeponEnemigo.push(
            { nombre: 'Sin ataque' },
        )
        cantidadLuchas = 6
    } else if (tipoJugador == 'Fuego' && tipoEnemigo == 'Tierra') {
        ataques.push(
            { nombre: 'Fuego 🔥', id: 'boton-fuego' },
        )
        ataquesMokeponEnemigo.push(
            { nombre: 'Sin ataque' },
        )
        cantidadLuchas = 6
    } else if (tipoJugador == 'Tierra' && tipoEnemigo == 'Agua') {
        ataques.push(
            { nombre: 'Tierra 🌱', id: 'boton-tierra' },
        )
        ataquesMokeponEnemigo.push(
            { nombre: 'Sin ataque' },
        )
        cantidadLuchas = 6
    } else if (tipoJugador == 'Fuego' && tipoEnemigo == 'Agua') {
        ataquesMokeponEnemigo.push(
            { nombre: 'Agua 💧', id: 'boton-agua' },
        )
        ataques.push(
            { nombre: 'Sin ataque' },
        )
        cantidadLuchas = 6
    } else if (tipoJugador == 'Tierra' && tipoEnemigo == 'Fuego') {
        ataquesMokeponEnemigo.push(
            { nombre: 'Fuego 🔥', id: 'boton-fuego' },
        )
        ataques.push(
            { nombre: 'Sin ataque' },
        )
        cantidadLuchas = 6
    } else {
        ataquesMokeponEnemigo.push(
            { nombre: 'Tierra 🌱', id: 'boton-tierra' },
        )
        ataques.push(
            { nombre: 'Sin ataque' },
        )
        cantidadLuchas = 6
    }

    console.log(ataques)
    console.log(tipoJugador)
    console.log(tipoEnemigo)
    mostrarAtaques (ataques)
}

function mostrarAtaques (ataques) {
    ataques.forEach((ataque) => {
        ataquesMokepon = `
        <button id=${ataque.id} class="boton-de-ataque BAtaque">${ataque.nombre}</button>
        `
        contenedorAtaques.innerHTML += ataquesMokepon

    })

    botones = document.querySelectorAll('.BAtaque')
    console.log(cantidadLuchas)
    secuenciaAtaque()
}

function secuenciaAtaque() {
    botones.forEach((boton) => {
        boton.addEventListener('click', (e) => {
            if (e.target.textContent === 'Sin ataque') {
                ataqueJugador.push('SIN ATAQUE')
                console.log(ataqueJugador)
                boton.style.background = '#1640D6'
                boton.disabled = true
            } else if (e.target.textContent === 'Fuego 🔥') {
                ataqueJugador.push('FUEGO')
                console.log(ataqueJugador)
                boton.style.background = '#1640D6'
                boton.disabled = true
            } else if (e.target.textContent === 'Agua 💧') {
                ataqueJugador.push('AGUA')
                console.log(ataqueJugador)
                boton.style.background = '#1640D6'
                boton.disabled = true
            } else {
                ataqueJugador.push('TIERRA')
                console.log(ataqueJugador)
                boton.style.background = '#1640D6'
                boton.disabled = true
            }
            enviarAtaques()
            desahabilitarBotones()
        })
    })
}

function desahabilitarBotones() {
    contenedorAtaques.style.display = 'none'
    sectionMensajes.innerHTML = `Has elegido ${ataqueJugador.slice(-1)}, tu enemigo está eligiendo un ataque`
}

function enviarAtaques() {
    fetch(`http://192.168.10.16/mokepon/${jugadorId}/ataques`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            ataques: ataqueJugador
        })
    })
    intervalo = setInterval(obtenerAtaques, 50)
}

function obtenerAtaques() {
    fetch(`http://192.168.10.16/mokepon/${enemigoId}/ataques`)
        .then(function (res) {
            if (res.ok) {
                res.json()
                    .then(function ({  ataques  }) {
                        ataqueEnemigo = ataques
                    })
            }
        })

        if (ataqueJugador.length == ataqueEnemigo.length) {
            AtaquesEnVivoJugador (ataqueJugador)
            reactivarBotones()
        } 
}

function reactivarBotones() {
    contenedorAtaques.style.display = 'flex'
}

function AtaquesEnVivoJugador (ataqueJugador) {

    clearInterval(intervalo)
  
    ataqueEnVivoJugador = ataqueJugador.slice(-1)
    console.log(ataqueEnVivoJugador)

    AtaquesEnVivoEnemigo (ataqueEnemigo)
}

function AtaquesEnVivoEnemigo (ataqueEnemigo) {

    ataqueEnVivoEnemigo = ataqueEnemigo.slice(-1)
    console.log(ataqueEnVivoEnemigo)

    ResultadosLuchas ()
}

function ResultadosLuchas () {

    if (ataqueEnVivoJugador == 'AGUA' && ataqueEnVivoEnemigo == 'AGUA' || 
        ataqueEnVivoJugador == 'FUEGO' && ataqueEnVivoEnemigo == 'FUEGO' || 
        ataqueEnVivoJugador == 'TIERRA' && ataqueEnVivoEnemigo == 'TIERRA') {
        crearMensaje('Empate')
    } else if (ataqueEnVivoJugador == 'AGUA' && ataqueEnVivoEnemigo == 'FUEGO' ||
        ataqueEnVivoJugador == 'FUEGO' && ataqueEnVivoEnemigo == 'TIERRA' ||
        ataqueEnVivoJugador == 'TIERRA' && ataqueEnVivoEnemigo == 'AGUA' ||
        ataqueEnVivoJugador == 'AGUA' && ataqueEnVivoEnemigo == 'SIN ATAQUE' ||
        ataqueEnVivoJugador == 'FUEGO' && ataqueEnVivoEnemigo == 'SIN ATAQUE' ||
        ataqueEnVivoJugador == 'TIERRA' && ataqueEnVivoEnemigo == 'SIN ATAQUE') {
        crearMensaje('Ganaste')
        victoriasJugador++
        spanVidasJugador.innerHTML = victoriasJugador
    } else {
        crearMensaje('Perdiste')
        victoriasEnemigo++
        spanVidasEnemigo.innerHTML = victoriasEnemigo
    }
    FinDeLaBatalla ()
}

function crearMensaje (desenlase) {
   
    let nuevoAtaqueDelJugador = document.createElement('p')
    let nuevoAtaqueDelEnemigo = document.createElement('p')

    sectionMensajes.innerHTML = desenlase
    nuevoAtaqueDelJugador.innerHTML = ataqueEnVivoJugador
    nuevoAtaqueDelEnemigo.innerHTML = ataqueEnVivoEnemigo

    ataquesDelJugador.appendChild(nuevoAtaqueDelJugador)
    ataquesDelEnemigo.appendChild(nuevoAtaqueDelEnemigo)
}

function FinDeLaBatalla () {
    if (ataqueJugador.length === cantidadLuchas) {
        revisarVidas()
    }
}

function revisarVidas () {
    
    if (victoriasJugador == victoriasEnemigo) {
        crearMensajeFinal ('¡FIN DEL JUEGO! EMPATASTE')
    } else if (victoriasJugador > victoriasEnemigo) {
        crearMensajeFinal ('¡FIN DEL JUEGO! HAS GANADO 🎉')
    } else {
        crearMensajeFinal ('¡FIN DEL JUEGO! LO SIENTO, PERDISTE 😭')
    }
}

function crearMensajeFinal (resultadoFinal) {
    
    sectionMensajes.innerHTML = resultadoFinal
    sectionReiniciar.style.display = 'block'
    
}

function reiniciarJuego() {
    location.reload()
}

window.addEventListener('load', iniciarJuego)