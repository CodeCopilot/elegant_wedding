// configuración global del objeto ruffle
window.RufflePlayer = window.RufflePlayer || {};

var _global = {};
window.RufflePlayer.config = {
    autoplay: 'on',
    // menu: 'false',
    contextMenu: 'off',
    quality: 'best',
    splashScreen: false,
    allowScriptAccess: true,
    wmode: 'transparent',
    preferredRenderer: 'wgpu-webgl', //'wgpu-webgl | webgpu | webgl | canvas'
    scale: 'showAll',
    unmuteOverlay: 'hidden',
    logLevel: 'error'
};

window.addEventListener( 'DOMContentLoaded', ()=>{
    set_obj();
} );

async function set_obj(){
    // const response = await fetch( 'src/?get=initMed' );
    const params = new URLSearchParams();
    params.append( 'get', 'initMed' );
    const response = await fetch( 'src/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: params.toString()
    });
    const blob = await response.blob();
    let blobUrl = URL.createObjectURL( blob );

    const ruffle = window.RufflePlayer.newest();
    const player = ruffle.createPlayer();
    const container = document.querySelector( '#stage > .core' );
    player.style.position = "relative";
    player.style.width = '100%';
    player.style.height = '100%';
    player.style.touchAction = 'auto';
    container.appendChild( player );
    player.ruffle().load( {
        url: blobUrl
    }).then(()=>{
        URL.revokeObjectURL(blobUrl);
        const _ruffle = document.querySelector( 'ruffle-player' );
        const _canvas = _ruffle.shadowRoot.querySelector( 'canvas' );
        _canvas.style.touchAction = 'auto';
        console.clear();
        _canvas.addEventListener("webglcontextlost", (event) => {
            event.preventDefault();
            //set_obj(); 
        }, false);
        console.log("%c NAME: Elegant Wedding \n " + 
            "VERSIÓN: 1.0 \n DATE: NOV 2025 \n AUTHOR: universedesign.net ", 
            "background: #14171A; color: #d1d1d1");


    });
};

function setAudio( id ){
    _$.sndPlaySound( "https://scr.universedesign.net/assets/sounds/0001/Streamingsound.mp3" );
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