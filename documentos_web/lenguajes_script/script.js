const salida = document.getElementById('salida');

function imprimir(texto) {
    salida.textContent = texto;
}

function limpiar() {
    salida.textContent = '(esperando ejecucion...)';
}

function demoVariables() {
    let nombre = 'Christian';
    const edad = 20;
    var antiguo = 'evitar var en codigo moderno';
    let activo = true;
    let nada = null;
    let indefinido;
    let lista = [1, 2, 3];
    let persona = { id: 1, rol: 'alumno' };

    imprimir(
`let nombre = "${nombre}" (string)
const edad = ${edad} (number)
var antiguo = "${antiguo}"
let activo = ${activo} (boolean)
let nada = ${nada}
let indefinido = ${indefinido}
let lista = [${lista}] (array)
let persona = ${JSON.stringify(persona)} (object)`
    );
}

function demoOperadores() {
    const a = 10, b = 3;
    imprimir(
`a = ${a}, b = ${b}
a + b = ${a + b}
a - b = ${a - b}
a * b = ${a * b}
a / b = ${a / b}
a % b = ${a % b}
a ** b = ${a ** b}
a == "10"  -> ${a == "10"} (igualdad debil)
a === "10" -> ${a === "10"} (igualdad estricta)
a > b && b > 0 -> ${a > b && b > 0}
!(a > b) -> ${!(a > b)}`
    );
}

function demoCondicionales() {
    const nota = 7;
    let resultado;
    if (nota >= 9) {
        resultado = 'Sobresaliente';
    } else if (nota >= 7) {
        resultado = 'Notable';
    } else if (nota >= 5) {
        resultado = 'Aprobado';
    } else {
        resultado = 'Suspenso';
    }
    const ternario = nota >= 5 ? 'Aprobado' : 'Suspenso';
    imprimir(`nota = ${nota}\nif/else: ${resultado}\nternario: ${ternario}`);
}

function demoBucles() {
    let texto = 'Bucle for:\n';
    for (let i = 1; i <= 5; i++) {
        texto += `  i = ${i}\n`;
    }
    texto += '\nBucle while:\n';
    let j = 0;
    while (j < 3) {
        texto += `  j = ${j}\n`;
        j++;
    }
    texto += '\nfor...of sobre array [10,20,30]:\n';
    for (const v of [10, 20, 30]) {
        texto += `  valor = ${v}\n`;
    }
    imprimir(texto);
}

function demoFunciones() {
    function suma(a, b) { return a + b; }
    const resta = function(a, b) { return a - b; };
    const multiplica = (a, b) => a * b;
    imprimir(
`Funcion declarada:    suma(3, 4) = ${suma(3, 4)}
Funcion expresada:    resta(10, 3) = ${resta(10, 3)}
Funcion flecha:       multiplica(5, 6) = ${multiplica(5, 6)}`
    );
}

function demoArrays() {
    const nums = [5, 2, 8, 1, 9];
    const duplicados = nums.map(n => n * 2);
    const pares = nums.filter(n => n % 2 === 0);
    const total = nums.reduce((acc, n) => acc + n, 0);
    imprimir(
`Array original: [${nums}]
.map(n => n*2):     [${duplicados}]
.filter(par):       [${pares}]
.reduce(suma): ${total}
Desestructuracion: const [primero, ...resto] = nums
  primero = ${nums[0]}
  resto = [${nums.slice(1)}]`
    );
}
