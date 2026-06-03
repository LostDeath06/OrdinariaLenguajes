function cambiarStyle() {
    const p = document.getElementById('texto-inline');
    p.style.color = '#e74c3c';
    p.style.fontSize = '1.5rem';
    p.style.fontWeight = 'bold';
    p.style.textTransform = 'uppercase';
}

function resetearStyle() {
    const p = document.getElementById('texto-inline');
    p.removeAttribute('style');
}

function toggleClase(clase) {
    const caja = document.getElementById('caja-clase');
    caja.classList.toggle(clase);
}

function cambiarTema() {
    const body = document.body;
    const actual = body.dataset.tema;
    body.dataset.tema = actual === 'claro' ? 'oscuro' : 'claro';
}

function cambiarColor(color) {
    document.documentElement.style.setProperty('--color-principal', color);
}
