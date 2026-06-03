const galeria = document.getElementById('galeria');
const log = document.getElementById('log');

function escribirLog(mensaje) {
    const hora = new Date().toLocaleTimeString();
    log.textContent = `[${hora}] ${mensaje}\n` + log.textContent;
}

function crearTarjeta(nombre, expirada = false) {
    const card = document.createElement('div');
    card.className = 'card';
    if (expirada) card.classList.add('expirada');
    card.dataset.nombre = nombre;

    const cierre = document.createElement('button');
    cierre.className = 'borrar';
    cierre.textContent = 'x';
    cierre.title = 'Eliminar esta tarjeta';
    cierre.addEventListener('click', () => {
        escribirLog(`Eliminada tarjeta "${nombre}" via .remove()`);
        card.remove();
    });

    const titulo = document.createElement('h3');
    titulo.textContent = nombre;

    const estado = document.createElement('p');
    estado.textContent = expirada ? '(expirada)' : 'activa';

    card.appendChild(cierre);
    card.appendChild(titulo);
    card.appendChild(estado);
    return card;
}

function poblarInicial() {
    const datos = [
        { nombre: 'Card A', expirada: false },
        { nombre: 'Card B', expirada: true },
        { nombre: 'Card C', expirada: false },
        { nombre: 'Card D', expirada: true },
        { nombre: 'Card E', expirada: false },
        { nombre: 'Card F', expirada: false },
    ];
    datos.forEach(d => galeria.appendChild(crearTarjeta(d.nombre, d.expirada)));
}

function borrarPrimero() {
    if (galeria.firstElementChild) {
        const nombre = galeria.firstElementChild.dataset.nombre;
        galeria.removeChild(galeria.firstElementChild);
        escribirLog(`Eliminada primera tarjeta "${nombre}" via parent.removeChild(hijo)`);
    } else {
        escribirLog('La galeria ya esta vacia.');
    }
}

function borrarUltimo() {
    if (galeria.lastElementChild) {
        const nombre = galeria.lastElementChild.dataset.nombre;
        galeria.lastElementChild.remove();
        escribirLog(`Eliminada ultima tarjeta "${nombre}" via element.remove()`);
    } else {
        escribirLog('La galeria ya esta vacia.');
    }
}

function borrarExpiradas() {
    const expiradas = galeria.querySelectorAll('.expirada');
    expiradas.forEach(el => el.remove());
    escribirLog(`Eliminadas ${expiradas.length} tarjetas expiradas en una pasada.`);
}

function vaciarGaleria() {
    const total = galeria.children.length;
    while (galeria.firstChild) {
        galeria.removeChild(galeria.firstChild);
    }
    escribirLog(`Galeria vaciada (${total} tarjetas) con bucle while + removeChild.`);
}

function restablecer() {
    vaciarGaleria();
    poblarInicial();
    escribirLog('Galeria restablecida con datos iniciales.');
}

poblarInicial();
