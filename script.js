const inputNota = document.getElementById('elemento');
const btnAdicionar = document.getElementById('btn-adicionar');
const btnCalcular = document.getElementById('btn-calcular');
const listaNotas = document.getElementById('lista-notas');
const resultado = document.getElementById('resultado');

let notas = [];

btnAdicionar.addEventListener('click', () => {
    let valorDigitado = inputNota.value.trim();

    if (valorDigitado === '') {
        alert('Por favor, insira uma nota');
        return;
    }

    valorDigitado = valorDigitado.replace(',', '.');
    let nota = Number(valorDigitado);

    if (isNaN(nota) || nota < 0 || nota > 10) {
        alert('A nota digitada é inválida, por favor, insira uma nota válida.');
        return;
    }

    notas.push(nota);

    let numeroNota = notas.length;
    listaNotas.value += 'A nota ' + numeroNota + ' foi ' + nota + '\n';

    inputNota.value = '';

});

btnCalcular.addEventListener('click', () => {
    if (notas.length === 0) return;

    let soma = 0;
    for (let i = 0; i < notas.length; i++) {
        soma += notas[i];
    }

    let media = soma / notas.length;
    resultado.textContent = 'A média é: ' + media.toFixed(2);
});