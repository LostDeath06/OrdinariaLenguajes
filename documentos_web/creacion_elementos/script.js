const formulario = document.getElementById('formulario');
const input = document.getElementById('tarea');
const lista = document.getElementById('lista');
const contador = document.getElementById('contador');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = input.value.trim();
    if (!texto) return;
    crearTarea(texto);
    input.value = '';
    input.focus();
    actualizarContador();
});

function crearTarea(texto) {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = texto;
    span.addEventListener('click', () => {
        span.classList.toggle('completada');
    });

    const boton = document.createElement('button');
    boton.textContent = 'Editar';
    boton.addEventListener('click', () => {
        const nuevo = prompt('Editar tarea:', span.textContent);
        if (nuevo !== null && nuevo.trim() !== '') {
            span.textContent = nuevo.trim();
        }
    });

    li.appendChild(span);
    li.appendChild(boton);
    lista.appendChild(li);
}

function actualizarContador() {
    contador.textContent = lista.children.length;
}

crearTarea('Tarea de ejemplo (clic para marcar como completada)');
crearTarea('Otra tarea (pulsa Editar para cambiar su texto)');
actualizarContador();
