const API = 'http://localhost:3000/tarefas';

const lista = document.getElementById('lista');
const vazio = document.getElementById('vazio');
const busca = document.getElementById('busca');
const overlay = document.getElementById('overlay');
const form = document.getElementById('form');
const inputTitulo = document.getElementById('titulo');
const inputDescricao = document.getElementById('descricao');

let todasTarefas = [];

function buscarTarefas(){
    fetch(API)
    .then(res => res.json())
    .then(res => {
        todasTarefas = res;
        inserirTarefas(res);
    })
} buscarTarefas();

function inserirTarefas(listaDeTarefas){
    if(listaDeTarefas.length > 0){
        vazio.hidden = true;
        lista.innerHTML = "";
        listaDeTarefas.map(tarefa => {
            lista.innerHTML += `
                <li>
                    <h5>${tarefa.titulo}</h5>
                    <p>${tarefa.descricao}</p>
                    <div class="actions">
                        <box-icon name='trash' size='sm' onclick="deletarTarefa(${tarefa.id})"></box-icon>
                    </div>
                </li>
            `;
        })
    } else {
        lista.innerHTML = "";
        vazio.hidden = false;
    }
}

function novaTarefa(event){
    event.preventDefault();

    const titulo = inputTitulo.value.trim();
    const descricao = inputDescricao.value.trim();
    if(!titulo) return alert('Digite um título');

    fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, descricao })
    })
    .then(() => {
        fecharModal();
        buscarTarefas();
    })
}

function deletarTarefa(id){
    fetch(`${API}/${id}`, { method: 'DELETE' })
    .then(() => buscarTarefas())
}

function pesquisarTarefa(){
    const termo = busca.value.trim().toLowerCase();
    const filtradas = todasTarefas.filter(t => t.titulo.toLowerCase().includes(termo));
    inserirTarefas(filtradas);
}

function abrirModal(){
    overlay.hidden = false;
    inputTitulo.focus();
}

function fecharModal(){
    overlay.hidden = true;
    form.reset();
}

// eventos
document.getElementById('btn-nova').addEventListener('click', abrirModal);
document.getElementById('btn-fechar').addEventListener('click', fecharModal);
overlay.addEventListener('click', (e) => { if(e.target === overlay) fecharModal(); });
form.addEventListener('submit', novaTarefa);
busca.addEventListener('input', pesquisarTarefa);