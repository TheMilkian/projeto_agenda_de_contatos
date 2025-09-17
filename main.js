const form = document.getElementById('form-contatos');
const nome = [];
const numero = [];
    let linhas = '';

form.addEventListener('submit', function (e) {
    e.preventDefault();
    adicionaLinha();
    atualizaTabela();
});

function adicionaLinha() {
    const inputNomeContato = document.getElementById('nome-contato');
    const inputNumeroContato = document.getElementById('numero-contato');

    if (nome.includes(inputNomeContato.value)) {
        alert(`O contato: ${inputNomeContato.value} já foi registrado`);
    } else {

    nome.push(inputNomeContato.value);
    numero.push(parseInt(inputNumeroContato.value));

    let linha = '<tr>';
    linha += `<td>${inputNomeContato.value}</td>`;
    linha += `<td>${inputNumeroContato.value}</td>`;
    linha += '</tr>';
    linhas += linha;

    }



    inputNomeContato.value = '';
    inputNumeroContato.value = '';
}

function atualizaTabela() {
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}

document.getElementById('contatos-salvos-nomes').innerHTML = inputNomeContato.value;
document.getElementById('contatos-salvos-numeros').innerHTML = inputNumeroContato.value;
