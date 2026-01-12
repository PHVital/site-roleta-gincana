const dados = {
    fileira: ['DIREITA', 'ESQUERDA', 'MEIO'],
    banco: Array.from({length: 15}, (_, i) => `FILA ${i + 1}`),
    perfil: ['CAMISA AZUL', 'USANDO ÓCULOS', 'CAMISA BRANCA', 'MOLETOM', 'RELÓGIO', 'CALÇA JEANS', 'CELULAR NA MÃO']
};

let perguntasDB = [];
let perguntasDisponiveis = []; // Corrigido o nome aqui
const ALTURA_ITEM = 120;

async function carregarPerguntas() {
    try {
        const resposta = await fetch('perguntas.json');
        perguntasDB = await resposta.json();
        perguntasDisponiveis = [...perguntasDB]; // Corrigido aqui
        atualizarContador();
        console.log("Perguntas carregadas com sucesso!");
    } catch (erro) {
        console.error("Erro ao carregar o arquivo JSON: ", erro);
        alert("Erro ao carregar perguntas. Verifique o arquivo perguntas.json");
    }
}

function inicializar() {
    carregarPerguntas();

    ['fileira', 'banco', 'perfil'].forEach(id => {
        const lista = document.getElementById(`lista-${id}`);
        let html = '';
        for (let i = 0; i < 20; i++) {
            dados[id].forEach(item => html += `<li class="slot-item">${item}</li>`);
        }
        lista.innerHTML = html;
    });
}

function girarSlot(id) {
    const lista = document.getElementById(`lista-${id}`);
    const totalItens = dados[id].length;
    const sorteado = Math.floor(Math.random() * totalItens);
    
    const voltaAlvo = 15; 
    const deslocamento = ((totalItens * voltaAlvo) + sorteado) * ALTURA_ITEM;

    lista.style.transition = 'none';
    lista.style.transform = 'translateY(0)';
    lista.offsetHeight; 
    lista.style.transition = 'transform 3s cubic-bezier(0.1, 0.9, 0.2, 1)';
    lista.style.transform = `translateY(-${deslocamento}px)`;
}

function gerarPergunta() {
    // 1. Verificação se ainda há perguntas
    if (perguntasDisponiveis.length === 0) {
        const resetar = confirm("Todas as perguntas já foram sorteadas! Deseja reiniciar a lista?");
        if (resetar) {
            perguntasDisponiveis = [...perguntasDB];
            atualizarContador();
        } else {
            return;
        }
    }
    
    // 2. Sorteio aleatório baseado no que resta
    const indiceSorteado = Math.floor(Math.random() * perguntasDisponiveis.length);
    const p = perguntasDisponiveis[indiceSorteado];

    // 3. Remove a pergunta da lista para não repetir
    perguntasDisponiveis.splice(indiceSorteado, 1);

    // 4. Exibe e atualiza
    exibirNoModal(p);
    atualizarContador();
}

function exibirNoModal(p) {
    document.getElementById('pergunta-header').innerHTML = `<h2 style="color:#e94560"> ${p.cat}</h2>`;
    document.getElementById('pergunta-corpo').innerHTML = `
        <p>${p.q}</p>
        <div class="opcoes-container">
            ${p.opt.map(o => `<div class="opcao-item">${o}</div>`).join('')}
        </div>
    `;
    
    document.getElementById('texto-resposta').innerText = `Resposta: ${p.r}`;
    document.getElementById('ref-biblica').innerText = p.ref;
    
    document.getElementById('area-resposta').classList.add('hidden');
    document.getElementById('btn-revelar').style.display = 'block';
    document.getElementById('modal-pergunta').style.display = 'block';
}

function atualizarContador() {
    const contador = document.getElementById('contador-perguntas');
    if (contador) {
        // Corrigido o nome da variável aqui também
        contador.innerHTML = `Restantes: ${perguntasDisponiveis.length} / Total: ${perguntasDB.length}`;
    }
}

function revelarResposta() {
    document.getElementById('area-resposta').classList.remove('hidden');
    document.getElementById('btn-revelar').style.display = 'none';
}

function fecharModal() {
    document.getElementById('modal-pergunta').style.display = 'none';
}

window.onload = inicializar;