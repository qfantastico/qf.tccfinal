/* 1. CONFIGURAÇÃO */
const totalFotos = 28;
const fotosPorBloco = 4;
const container = document.getElementById('vitrine');

let count = 0;
const countDisplay = document.getElementById('bagCount');

function addToCart() {
    count++;
    if (countDisplay) countDisplay.innerText = count;
    alert("Produto adicionado ao carrinho!");
}

/* 2. A FUNÇÃO DE MONTAGEM */
function montarVitrine() {
    if (!container) return;

    const totalBlocos = totalFotos / fotosPorBloco;

    for (let i = 0; i < totalBlocos; i++) {

        // Criamos o elemento do Bloco (Sequência)
        const secaoBloco = document.createElement('section');
        secaoBloco.className = 'bloco-sequencia';

        // Título visual do bloco
        secaoBloco.innerHTML = `<h2 class="text-gray-400 uppercase tracking-widest mb-2 w-full text-xs">Sequência ${i + 1}</h2>`;

        // --- O SEGREDO ESTÁ AQUI: Loop interno para cada CARD ---
        for (let j = 1; j <= fotosPorBloco; j++) {
            // Este ID vai de 1 até 28 individualmente
            const idUnico = (i * fotosPorBloco) + j;

            // Definimos as fotos baseadas no ID de cada quadro, não do bloco
            const fotoPrincipal = `./img/ft${idUnico}.jpg`;

            // Foto secundária (hover)
            const fotoSecundaria = `./img/ft${idUnico}_detalhe.jpg`;

            const cardHTML = `
                <div class="card" onclick="addToCart()">
                    <div class="relative overflow-hidden">
                        <img src="${fotoPrincipal}" class="img-principal" alt="Produto ${idUnico}" 
                             onerror="this.src='https://via.placeholder.com/300x400?text=Foto+${idUnico}'">
                        
                        <img src="${fotoSecundaria}" class="img-secundaria" alt="Detalhe ${idUnico}"
                             onerror="this.style.display='none'">
                    </div>
                    
                    <div class="info-produto">
                        <p class="nome font-bold">Peça Exclusiva #${idUnico}</p>
                        <p class="preco text-gray-500">R$ 119,90</p>
                    </div>
                </div>
            `;

            secaoBloco.innerHTML += cardHTML;
        }

        container.appendChild(secaoBloco);
    }
}

/* 3. EXECUÇÃO */
window.onload = montarVitrine;

/* --- ADIÇÃO: LÓGICA PARA OS BOTÕES 'BTN-BUY' INTEGRADA AO SEU CARRINHO --- */

document.addEventListener('DOMContentLoaded', () => {
    const botoesComprar = document.querySelectorAll('.btn-buy');

    botoesComprar.forEach((botao) => {
        botao.addEventListener('click', (event) => {
            // Impede que o clique no botão ative outros eventos por acidente
            event.stopPropagation();

            // 1. Chama a SUA função original para atualizar o contador e mostrar o alerta
            addToCart();
            
            // 2. Feedback visual específico do botão (fica verde e muda o texto)
            const textoOriginal = botao.innerText;
            botao.innerText = "Adicionado!";
            botao.style.backgroundColor = "#25d366"; 

            setTimeout(() => {
                botao.innerText = textoOriginal;
                botao.style.backgroundColor = "#000"; 
            }, 2000);
        });
    });
});

// alteração dos botoes calças e bermudas



/* --- LÓGICA DA LISTA LATERAL DO CARRINHO (SEM ALTERAR O ANTERIOR) --- */

// 1. Criar a estrutura do carrinho na página dinamicamente
const sideCart = document.createElement('div');
sideCart.id = 'side-cart';
sideCart.innerHTML = `
    <div class="cart-header">
        <h2>Meu Carrinho</h2>
        <button class="close-cart" onclick="toggleCart()">×</button>
    </div>
    <ul id="cart-items-list"></ul>
    <button class="btn-buy" style="margin-top:20px">Finalizar Pedido</button>
`;
document.body.appendChild(sideCart);

// 2. Função para abrir/fechar
function toggleCart() {
    sideCart.classList.toggle('open');
}

// 3. Modificar a lógica de clique para alimentar a lista
document.addEventListener('DOMContentLoaded', () => {
    // Escuta cliques no botão de fechar do header (🛒) se ele existir
    const bagIcon = document.querySelector('header div:last-child');
    if(bagIcon) bagIcon.style.cursor = 'pointer';
    if(bagIcon) bagIcon.addEventListener('click', toggleCart);

    // Captura cliques em qualquer botão ou card de compra
    document.addEventListener('click', (event) => {
        const target = event.target;
        
        // Verifica se clicou num botão de compra ou num card
        if (target.classList.contains('btn-buy') || target.closest('.card')) {
            const card = target.closest('.card');
            if (!card) return;

            const nome = card.querySelector('h3')?.innerText || card.querySelector('.nome')?.innerText;
            const preco = card.querySelector('.preco')?.innerText || "R$ 119,90";

            // Adiciona na lista visual
            const lista = document.getElementById('cart-items-list');
            const item = document.createElement('li');
            item.className = 'cart-item';
            item.innerHTML = `<span>${nome}</span> <b>${preco}</b>`;
            lista.appendChild(item);

            // Abre o carrinho para mostrar o item adicionado
            if(!sideCart.classList.contains('open')) toggleCart();
        }
    });
});

