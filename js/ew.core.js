// configuración global del objeto IDEX
window.IdexPlayer = window.IdexPlayer || {};

var _global = {};
window.IdexPlayer.config = {
    autoplay: 'on',
    // menu: 'false',
    contextMenu: 'off',
    quality: 'best', // low | medium | high | best
    splashScreen: false,
    allowScriptAccess: true,
    wmode: 'transparent',
    preferredRenderer: 'wgpu-webgl', //'wgpu-webgl | webgpu | webgl | canvas'
    scale: 'showAll', // showAll | noborder | exactfit | noscale
    unmuteOverlay: 'hidden',
    logLevel: 'info'
};

/* ---------- Supersampling adaptativo ---------- */
const SWF_W = 720;             // tamaño estándar de tus animaciones
const SWF_H = 720;
const TARGET_DENSITY = 1.4;    // píxeles de canvas por píxel del SWF que quieres lograr
const SS_MIN  = 1;             // sin supersampling
const SS_MAX  = 2;           // tope para cuidar GPU y memoria
const SS_STEP = 0.05;          // redondeo para evitar recalcular por cambios mínimos

function initSupersampling() {
    const stage = document.getElementById('stage');
    const core  = stage.querySelector('.core');
    let raf = 0;

    function update() {
        raf = 0;

        // --size se lee del CSS, así hay una sola fuente de verdad
        const size = parseFloat(getComputedStyle(core).getPropertyValue('--size')) || 1;
        const dpr  = window.devicePixelRatio || 1;

        // Área visible del core (se mide el stage, no el core, para no crear un bucle)
        const visW = stage.clientWidth  * size;
        const visH = stage.clientHeight * size;
        if (!visW || !visH) return;

        // Escala real del SWF en pantalla con scale: 'showAll'
        const k = Math.min(visW / SWF_W, visH / SWF_H);

        let ss = TARGET_DENSITY / (k * dpr);
        ss = Math.min(SS_MAX, Math.max(SS_MIN, ss));
        ss = Math.round(ss / SS_STEP) * SS_STEP;

        const next = ss.toFixed(2);
        if (core.style.getPropertyValue('--ss') !== next) {
            core.style.setProperty('--ss', next);
            //console.log('--ss =', next);   // descomenta para depurar
            alert('--ss = ' + next);
        }
    }

    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };

    // Cambia el tamaño del escenario: redimensionar ventana, pantalla completa, rotar el móvil
    new ResizeObserver(schedule).observe(stage);

    // Cambia el DPR: zoom del navegador o mover la ventana a otro monitor
    (function watchDpr() {
        matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
            .addEventListener('change', () => { schedule(); watchDpr(); }, { once: true });
    })();

    update();
}

window.addEventListener( 'DOMContentLoaded', ()=>{
    const stage = document.querySelector("body");
    const button = document.querySelector("footer > :nth-child(1)");

const TXT_ENTRAR = "[Pantalla Completa]";
const TXT_SALIR  = "[Salir de Pantalla Completa]";

// Pantalla completa de la API, o de F11 (display-mode lo detecta en navegadores modernos)
function enPantallaCompleta() {
    return !!document.fullscreenElement ||
           matchMedia("(display-mode: fullscreen)").matches;
}

function actualizarBoton() {
    button.textContent = enPantallaCompleta() ? TXT_SALIR : TXT_ENTRAR;
}

async function alternarPantallaCompleta() {
    try {
        if (document.fullscreenElement) {
            await document.exitFullscreen();
        } else if (!enPantallaCompleta()) {
            await stage.requestFullscreen();
        }
        // Si está en F11 puro, JS no puede salir: el usuario debe pulsar F11
    } catch (error) {
        console.error("No se pudo cambiar la pantalla completa:", error);
    }
}

button.addEventListener("click", alternarPantallaCompleta);

// F11 pasa a usar la API, así el botón y la tecla siempre coinciden
document.addEventListener("keydown", (e) => {
    if (e.key === "F11") {
        e.preventDefault();
        alternarPantallaCompleta();
    }
});

document.addEventListener("fullscreenchange", actualizarBoton);
window.addEventListener("resize", actualizarBoton);
actualizarBoton();

    if(!_$.device()){
        alert(_$.device())
        initSupersampling();
    }
    //set_idex();
    alert("ok - css")
    createIdex();
} );

async function set_idex() {
    const params = new URLSearchParams();
    params.append( 'get', 'initMed' );
    const response = await fetch('src/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: params.toString()
    });
    // 1. Obtener el lector de flujo (stream) y el tamaño total
    const reader = response.body.getReader();
    const contentLength = +response.headers.get( 'Content-Length' );
    // 2. Preparar el contenedor e IDEX
    const idex = window.IdexPlayer.newest();
    const player = idex.createPlayer();
    const container = document.querySelector( '#stage > .core' );
    container.innerHTML = '';
    player.style.position = "relative";
    player.style.width = '100%';
    player.style.height = '99%';
    player.style.touchAction = 'auto';
    container.appendChild( player );
    // 3. Crear un array para ir acumulando los bytes
    let receivedLength = 0;
    let chunks = []; 
    // 4. Leer el flujo de datos
    while( true ) {
        const { done, value } = await reader.read();
        if ( done ) break;
        chunks.push( value );
        receivedLength += value.length;
        /* NOTA TÉCNICA: IDEX necesita el archivo completo para iniciar el núcleo de Rust,
           pero al alimentar el reproductor mediante un stream manual o ArrayBuffer 
           después de una descarga controlada por JS, el motor de IDEX procesa 
           el progreso interno mucho mejor que con un ObjectURL de Blob.
        */
    }
    // 5. Unir todos los pedazos en un solo Uint8Array
    let chunksAll = new Uint8Array( receivedLength );
    let position = 0;
    for( let chunk of chunks ) {
        chunksAll.set( chunk, position );
        position += chunk.length;
    }
    // 6. Cargar en IDEX como DATA (ArrayBuffer)
    // Esto hace que IDEX interprete los bytes inmediatamente
    player.idex().load({
        data: chunksAll.buffer,
        contentType: "application/x-www-form-urlencoded" //application/x-shockwave-flash
    }).then(() => {
        const _idex = document.querySelector( 'idex-player' );
        const _canvas = _idex.shadowRoot.querySelector( 'canvas' );
        _canvas.style.touchAction = 'auto';
        //console.clear();
        _canvas.addEventListener( "webglcontextlost", ( event ) => {
            event.preventDefault();
            set_idex(); 
        }, false );
        console.log("%c NAME: Elegant Wedding \n " + 
            "VERSIÓN: 1.3 \n DATE: DIC 2027 \n AUTHOR: Code Copilot ", 
            "background: #14171A; color: #d1d1d1");
    });
};

function createIdex(){
    const idex = window.IdexPlayer.newest();
    const player = idex.createPlayer();
    const container = document.querySelector( '#stage > .core' );
    container.innerHTML = '';
    player.style.position = "relative";
    player.style.width = '100%';
    player.style.height = '99%';
    player.style.touchAction = 'auto';
    container.appendChild(player);
    player.idex().load("assets/media/elegant_wedding.swf").then(() => {
        const _idex = document.querySelector( 'idex-player' );
        const _canvas = _idex.shadowRoot.querySelector( 'canvas' );
        _canvas.style.touchAction = 'auto';
        //console.clear();
        _canvas.addEventListener( "webglcontextlost", ( event ) => {
            event.preventDefault();
            set_idex(); 
        }, false );
        console.log("%c NAME: Elegant Wedding \n " + 
            "VERSIÓN: 1.3 \n DATE: DIC 2027 \n AUTHOR: Code Copilot ", 
            "background: #14171A; color: #d1d1d1");
    }).catch((e) => {
        console.error(`IDEX failed to load the file: ${e}`);
    });
}

function setAudio( id ){
    //_$.sndPlaySound( "assets/sounds/Streamingsound.mp3" );
    _$.sndPlaySound({
        src: 'assets/sounds/Streamingsound.idxdata',
        streaming: true,
        // stopMixers: true,
        volume: 1
    });
}


/*Detectamos que el usuario cambió de pestaña o minimizó la ventana*/
// document.addEventListener("visibilitychange", () => {
//     if (document.hidden) {
//         console.log("La ventana se minimizó o el usuario cambió de pestaña");
//         // Aquí podrías pausar el archivo .swf de Ruffle
//     } else {
//         console.log("El usuario regresó a la página");
//     }
// });