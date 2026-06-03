const lienzo = document.getElementById('lienzo');
const ctx = lienzo.getContext('2d');
const elPuntosJugador = document.getElementById('puntos-jugador');
const elPuntosCpu = document.getElementById('puntos-cpu');
const elRecord = document.getElementById('record');
const btnIniciar = document.getElementById('btn-iniciar');
const btnPausa = document.getElementById('btn-pausa');
const btnReset = document.getElementById('btn-reset');
const chkSonido = document.getElementById('sonido');
const mensaje = document.getElementById('mensaje');

const ANCHO = lienzo.width;
const ALTO = lienzo.height;
const PALA_ANCHO = 12;
const PALA_ALTO = 80;
const BOLA_RADIO = 8;
const VELOCIDAD_CPU = 4.5;
const PUNTOS_GANAR = 5;

const estado = {
    jugando: false,
    pausado: false,
    palaJugadorY: ALTO / 2 - PALA_ALTO / 2,
    palaCpuY: ALTO / 2 - PALA_ALTO / 2,
    bolaX: ANCHO / 2,
    bolaY: ALTO / 2,
    bolaVX: 5,
    bolaVY: 3,
    puntosJugador: 0,
    puntosCpu: 0,
    record: Number(localStorage.getItem('pong-record') || 0),
};

elRecord.textContent = estado.record;

lienzo.addEventListener('mousemove', (e) => {
    const rect = lienzo.getBoundingClientRect();
    const escala = lienzo.height / rect.height;
    const y = (e.clientY - rect.top) * escala;
    estado.palaJugadorY = Math.max(0, Math.min(ALTO - PALA_ALTO, y - PALA_ALTO / 2));
});

btnIniciar.addEventListener('click', () => {
    if (!estado.jugando) {
        estado.jugando = true;
        estado.pausado = false;
        ocultarMensaje();
        bucle();
    }
});

btnPausa.addEventListener('click', () => {
    if (!estado.jugando) return;
    estado.pausado = !estado.pausado;
    if (!estado.pausado) bucle();
    else mostrarMensaje('PAUSA');
});

btnReset.addEventListener('click', () => reiniciarPartida());

function reiniciarPartida() {
    estado.jugando = false;
    estado.pausado = false;
    estado.puntosJugador = 0;
    estado.puntosCpu = 0;
    actualizarHUD();
    sacarBola(1);
    pintar();
    ocultarMensaje();
}

function sacarBola(direccion) {
    estado.bolaX = ANCHO / 2;
    estado.bolaY = ALTO / 2;
    const velocidadBase = 5 + Math.min(estado.puntosJugador + estado.puntosCpu, 5);
    estado.bolaVX = direccion * velocidadBase;
    estado.bolaVY = (Math.random() * 4 - 2);
}

function pitido(frecuencia) {
    if (!chkSonido.checked) return;
    try {
        const ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctxAudio.createOscillator();
        const gain = ctxAudio.createGain();
        osc.frequency.value = frecuencia;
        osc.type = 'square';
        osc.connect(gain);
        gain.connect(ctxAudio.destination);
        gain.gain.setValueAtTime(0.05, ctxAudio.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + 0.1);
        osc.start();
        osc.stop(ctxAudio.currentTime + 0.1);
    } catch (e) { /* ignorar */ }
}

function actualizar() {
    estado.bolaX += estado.bolaVX;
    estado.bolaY += estado.bolaVY;

    if (estado.bolaY - BOLA_RADIO < 0 || estado.bolaY + BOLA_RADIO > ALTO) {
        estado.bolaVY *= -1;
        pitido(200);
    }

    if (estado.bolaX - BOLA_RADIO < PALA_ANCHO &&
        estado.bolaY > estado.palaJugadorY &&
        estado.bolaY < estado.palaJugadorY + PALA_ALTO &&
        estado.bolaVX < 0) {
        estado.bolaVX *= -1.05;
        const golpe = (estado.bolaY - (estado.palaJugadorY + PALA_ALTO / 2)) / (PALA_ALTO / 2);
        estado.bolaVY = golpe * 5;
        pitido(440);
    }

    if (estado.bolaX + BOLA_RADIO > ANCHO - PALA_ANCHO &&
        estado.bolaY > estado.palaCpuY &&
        estado.bolaY < estado.palaCpuY + PALA_ALTO &&
        estado.bolaVX > 0) {
        estado.bolaVX *= -1.05;
        const golpe = (estado.bolaY - (estado.palaCpuY + PALA_ALTO / 2)) / (PALA_ALTO / 2);
        estado.bolaVY = golpe * 5;
        pitido(330);
    }

    const centroCpu = estado.palaCpuY + PALA_ALTO / 2;
    if (centroCpu < estado.bolaY - 10) estado.palaCpuY += VELOCIDAD_CPU;
    else if (centroCpu > estado.bolaY + 10) estado.palaCpuY -= VELOCIDAD_CPU;
    estado.palaCpuY = Math.max(0, Math.min(ALTO - PALA_ALTO, estado.palaCpuY));

    if (estado.bolaX < 0) {
        estado.puntosCpu++;
        actualizarHUD();
        if (estado.puntosCpu >= PUNTOS_GANAR) return finalizar('Has perdido. La CPU gana ' + estado.puntosCpu + '-' + estado.puntosJugador);
        sacarBola(1);
    } else if (estado.bolaX > ANCHO) {
        estado.puntosJugador++;
        actualizarHUD();
        if (estado.puntosJugador >= PUNTOS_GANAR) {
            if (estado.puntosJugador > estado.record) {
                estado.record = estado.puntosJugador;
                localStorage.setItem('pong-record', estado.record);
                elRecord.textContent = estado.record;
            }
            return finalizar('Has ganado ' + estado.puntosJugador + '-' + estado.puntosCpu);
        }
        sacarBola(-1);
    }
}

function pintar() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, ANCHO, ALTO);

    ctx.strokeStyle = '#222';
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(ANCHO / 2, 0);
    ctx.lineTo(ANCHO / 2, ALTO);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#00ff88';
    ctx.fillRect(0, estado.palaJugadorY, PALA_ANCHO, PALA_ALTO);

    ctx.fillStyle = '#ff4757';
    ctx.fillRect(ANCHO - PALA_ANCHO, estado.palaCpuY, PALA_ANCHO, PALA_ALTO);

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(estado.bolaX, estado.bolaY, BOLA_RADIO, 0, Math.PI * 2);
    ctx.fill();
}

function bucle() {
    if (!estado.jugando || estado.pausado) return;
    actualizar();
    pintar();
    if (estado.jugando && !estado.pausado) requestAnimationFrame(bucle);
}

function actualizarHUD() {
    elPuntosJugador.textContent = estado.puntosJugador;
    elPuntosCpu.textContent = estado.puntosCpu;
}

function mostrarMensaje(texto) {
    mensaje.textContent = texto;
    mensaje.classList.remove('oculto');
}

function ocultarMensaje() {
    mensaje.classList.add('oculto');
}

function finalizar(texto) {
    estado.jugando = false;
    mostrarMensaje(texto + ' - pulsa Reiniciar.');
}

sacarBola(1);
pintar();
