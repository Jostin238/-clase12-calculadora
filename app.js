const pantalla = document.getElementById('pantalla');
let actual = '0';
let anterior = null;
let operador = null;
let reiniciar = false;
function mostrar() { pantalla.textContent = actual; }
function agregarDigito(d) {
    if (reiniciar || actual === 'Error') { actual = '0'; reiniciar = false; }
    if (d === '.' && actual.includes('.')) return;
    actual = (actual === '0' && d !== '.') ? d : actual + d;
    mostrar();
}
function elegirOperador(op) {
    if (operador !== null) calcular();
    if (actual === 'Error') return;
    anterior = Number(actual);
    operador = op;
    actual = '0';
    reiniciar = false;
}
function calcular() {
    if (operador === null) return;
    const b = Number(actual);
    let r;
    switch (operador) {
        case '+': r = anterior + b; break;
        case '-': r = anterior - b; break;
        case '*': r = anterior * b; break;
        case '/': r = anterior / b; break;
    }
    actual = Number.isFinite(r) ? String(Number(r.toPrecision(12))) : 'Error';
    operador = null;
    reiniciar = true;
    mostrar();
}
function porcentaje() {
    if (actual === 'Error') return;
    const n = Number(actual);
    actual = String(operador ? anterior * n / 100 : n / 100);
    mostrar();
}
function limpiar() {
    actual = '0'; anterior = null; operador = null; reiniciar = false; mostrar();
}
document.querySelector('.teclado').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.num) agregarDigito(b.dataset.num);
    if (b.dataset.op) elegirOperador(b.dataset.op);
    if (b.dataset.accion === 'igual') calcular();
    if (b.dataset.accion === 'limpiar') limpiar();
    if (b.dataset.accion === 'porcentaje') porcentaje();
});
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (/^[0-9.]$/.test(e.key)) agregarDigito(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) elegirOperador(e.key);
    if (e.key === '%') porcentaje();
    if (e.key === 'Escape') limpiar();
    if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); calcular(); }
});
