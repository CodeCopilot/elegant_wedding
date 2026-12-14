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
const SWF_W = 405;             // tamaño estándar de tus animaciones
const SWF_H = 720;
const TARGET_DENSITY = 2;    // píxeles de canvas por píxel del SWF que quieres lograr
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
            // console.log('--ss =', next);   // descomenta para depurar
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
        _$("header#stage > .core").addClass("ss");
        initSupersampling();
    }
    set_idex();
    //createIdex();
} );

async function set_idex() {
    // --- Indicador de progreso (en body, para no chocar con "header#stage > *") ---
    document.getElementById('carga')?.remove();
    const barra = document.createElement('div');
    barra.id = 'carga';
    barra.innerHTML = '<div class="pct">0%</div><div class="pista"><div class="relleno"></div></div>';
    document.body.appendChild(barra);
    const pct = barra.querySelector('.pct');
    const relleno = barra.querySelector('.relleno');

    try {
        const params = new URLSearchParams();
        params.append( 'get', 'initMed' );
        const response = await fetch('https://www.teddiespalmas.com/idex/src/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: params.toString()
        });
        if ( !response.ok ) throw new Error( 'El servidor respondió ' + response.status );

        // 1. Lector de flujo y tamaño total (0 si el servidor no lo envía)
        const reader = response.body.getReader();
        const contentLength = +response.headers.get( 'Content-Length' ) || 0;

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

        // 3. Leer el flujo acumulando trozos y mostrando el progreso
        let receivedLength = 0;
        const chunks = [];
        while( true ) {
            const { done, value } = await reader.read();
            if ( done ) break;
            chunks.push( value );
            receivedLength += value.length;

            if ( contentLength > 0 ) {
                const p = Math.min( 100, Math.round( receivedLength / contentLength * 100 ) );
                pct.textContent = p + '%';
                relleno.style.width = p + '%';
            } else {
                pct.textContent = ( receivedLength / 1048576 ).toFixed( 1 ) + ' MB';
            }
        }
        pct.textContent = 'Preparando IDEX...';   // la descarga terminó; Ruffle compila y arranca

        // 4. Unir los trozos en un solo ArrayBuffer
        const buffer = await new Blob( chunks ).arrayBuffer();

        // 5. Cargar en IDEX como DATA
        await player.idex().load({
            data: buffer,
            contentType: "application/x-www-form-urlencoded" //application/x-shockwave-flash
        });

        const _idex = document.querySelector( 'idex-player' );
        const _canvas = _idex.shadowRoot.querySelector( 'canvas' );
        _canvas.style.touchAction = 'auto';
        console.clear();
        _canvas.addEventListener( "webglcontextlost", ( event ) => {
            event.preventDefault();
            set_idex();
        }, false );
        barra.remove();
        console.log("%c NAME: Elegant Wedding \n " +
            "VERSIÓN: 1.3 \n DATE: DIC 2027 \n AUTHOR: Code Copilot ",
            "background: #14171A; color: #d1d1d1");
    } catch ( e ) {
        console.error( '[set_idex] No se pudo cargar la animación:', e );
        pct.textContent = 'No se pudo cargar';
    }
};

/*function createIdex(){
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
}*/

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