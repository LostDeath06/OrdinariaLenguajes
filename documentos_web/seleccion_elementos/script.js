const salida = document.getElementById('salida');

function imprimir(texto) {
    salida.textContent = texto;
}

function limpiar() {
    document.querySelectorAll('.resaltado').forEach(el => el.classList.remove('resaltado'));
    imprimir('(resaltado limpiado)');
}

function porId() {
    const el = document.getElementById('titulo-pagina');
    el.classList.add('resaltado');
    imprimir(`getElementById('titulo-pagina')\n--> ${el.tagName}: "${el.textContent.trim()}"`);
}

function porClase() {
    const els = document.getElementsByClassName('destacado');
    let texto = `getElementsByClassName('destacado') -> HTMLCollection con ${els.length} elementos\n`;
    for (const el of els) {
        el.classList.add('resaltado');
        texto += `  - ${el.tagName}: "${el.textContent}"\n`;
    }
    imprimir(texto);
}

function porEtiqueta() {
    const els = document.getElementsByTagName('div');
    let texto = `getElementsByTagName('div') -> ${els.length} elementos\n`;
    for (const el of els) {
        if (el.classList.contains('producto')) {
            el.classList.add('resaltado');
            texto += `  - "${el.textContent}"\n`;
        }
    }
    imprimir(texto);
}

function querySingle() {
    const el = document.querySelector('.producto');
    el.classList.add('resaltado');
    imprimir(`querySelector('.producto') -> primer match\n--> "${el.textContent}"`);
}

function queryAll() {
    const els = document.querySelectorAll('.producto');
    let texto = `querySelectorAll('.producto') -> NodeList con ${els.length} elementos\n`;
    els.forEach((el, i) => {
        el.classList.add('resaltado');
        texto += `  [${i}] "${el.textContent}"\n`;
    });
    imprimir(texto);
}

function dataset() {
    const els = document.querySelectorAll('.producto');
    let total = 0;
    let texto = 'Acceso a atributos data-* mediante el.dataset:\n';
    els.forEach(el => {
        const precio = Number(el.dataset.precio);
        total += precio;
        texto += `  ${el.textContent} -> dataset.precio = ${precio}\n`;
    });
    texto += `\nSuma total: ${total} EUR`;
    imprimir(texto);
}
