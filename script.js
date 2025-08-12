// 1. Dados: Array de objetos com os produtos do cardápio
const produtos = [
    {
        id: 1,
        nome: "Hambúrguer Clássico",
        descricao: "Pão, carne, queijo, alface e tomate.",
        preco: 25.00,
        imagem: "https://via.placeholder.com/300x180/FF5733/fff?text=Hambúrguer",
        categoria: "Lanches"
    },
    {
        id: 2,
        nome: "Batata Frita",
        descricao: "Batatas crocantes e salgadas.",
        preco: 12.00,
        imagem:"images/batata.jpg", 
        categoria: "Acompanhamentos"
    },
    {
        id: 3,
        nome: "Pizza Margherita",
        descricao: "Molho de tomate, mussarela e manjericão fresco.",
        preco: 45.00,
        imagem: "https://via.placeholder.com/300x180/FF5733/fff?text=Pizza+Margherita",
        categoria: "Pizzas"
    },
    {
        id: 4,
        nome: "Coca-Cola Lata",
        descricao: "Refrigerante em lata.",
        preco: 6.00,
        imagem: "https://via.placeholder.com/300x180/FF5733/fff?text=Coca-Cola",
        categoria: "Bebidas"
    },
    {
        id: 5,
        nome: "pao com queijo",
        descricao: "Alface, croutons e molho Caesar.",
        preco: 7.50,
        imagem:  "images/" ,
        categoria: "Saladas"
    },
    {
        id: 6,
        nome: "Água Mineral",
        descricao: "Água sem gás.",
        preco: 4.00,
        imagem: "https://via.placeholder.com/300x180/FF5733/fff?text=Água",
        categoria: "Bebidas"
    },
    {
        id: 7,
        nome: "Hambúrguer ",
        descricao: "Pão, filé de frango empanado, alface, tomate e maionese.",
        preco: 28.00,
        imagem: "images/hamburguer.jpg",
        categoria: "Lanches"
    },
    {
        id: 8,
        nome: "Pastel de Queijo",
        descricao: "Pastel frito de queijo cremoso.",
        preco: 8.00,
        imagem: "https://via.placeholder.com/300x180/FF5733/fff?text=Pastel+Queijo",
        categoria: "Acompanhamentos"
    }
];

// 2. Variáveis e elementos do DOM
const itensCardapioContainer = document.getElementById('itens-cardapio-container');
const itensCarrinhoContainer = document.getElementById('itens-carrinho-container');
const valorTotalElemento = document.getElementById('valor-total');
const categoriaFiltro = document.getElementById('categoria-filtro');
const buscaInput = document.getElementById('busca');
const carrinho = [];

// 3. Funções para renderizar e manipular o DOM
function renderizarProdutos(listaDeProdutos) {
    itensCardapioContainer.innerHTML = '';
    listaDeProdutos.forEach(produto => {
        const itemHtml = `
            <div class="item-cardapio" data-id="${produto.id}">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <div class="item-cardapio-conteudo">
                    <h3>${produto.nome}</h3>
                    <p>${produto.descricao}</p>
                    <span class="preco">R$ ${produto.preco.toFixed(2).replace('.', ',')}</span>
                    <button class="botao-adicionar" onclick="adicionarAoCarrinho(${produto.id})">Adicionar ao Carrinho</button>
                </div>
            </div>
        `;
        itensCardapioContainer.innerHTML += itemHtml;
    });
}

function renderizarCarrinho() {
    itensCarrinhoContainer.innerHTML = '';
    let total = 0;
    
    if (carrinho.length === 0) {
        itensCarrinhoContainer.innerHTML = '<p>Seu carrinho está vazio.</p>';
    } else {
        carrinho.forEach(item => {
            const itemHtml = `
                <div class="item-carrinho" data-id="${item.id}">
                    <img src="${item.imagem}" alt="${item.nome}">
                    <div class="item-carrinho-info">
                        <h4>${item.nome}</h4>
                        <p>R$ ${item.preco.toFixed(2).replace('.', ',')}</p>
                        <p>Quantidade: ${item.quantidade}</p>
                    </div>
                    <button class="botao-remover" onclick="removerDoCarrinho(${item.id})">Remover</button>
                </div>
            `;
            itensCarrinhoContainer.innerHTML += itemHtml;
            total += item.preco * item.quantidade;
        });
    }

    valorTotalElemento.textContent = total.toFixed(2).replace('.', ',');
    const botaoFinalizar = document.getElementById('botao-finalizar-compra');
    if (carrinho.length > 0) {
        botaoFinalizar.disabled = false;
    } else {
        botaoFinalizar.disabled = true;
    }
}

function adicionarAoCarrinho(id) {
    const produtoEncontrado = produtos.find(p => p.id === id);
    const itemNoCarrinho = carrinho.find(item => item.id === id);

    if (itemNoCarrinho) {
        itemNoCarrinho.quantidade++;
    } else {
        carrinho.push({ ...produtoEncontrado, quantidade: 1 });
    }
    renderizarCarrinho();
}

function removerDoCarrinho(id) {
    const itemNoCarrinho = carrinho.find(item => item.id === id);

    if (itemNoCarrinho) {
        if (itemNoCarrinho.quantidade > 1) {
            itemNoCarrinho.quantidade--;
        } else {
            const index = carrinho.indexOf(itemNoCarrinho);
            carrinho.splice(index, 1);
        }
    }
    renderizarCarrinho();
}

function popularCategorias() {
    const categorias = [...new Set(produtos.map(p => p.categoria))];
    categorias.forEach(categoria => {
        const option = document.createElement('option');
        option.value = categoria;
        option.textContent = categoria;
        categoriaFiltro.appendChild(option);
    });
}

// 4. Listeners de eventos
categoriaFiltro.addEventListener('change', (e) => {
    const categoriaSelecionada = e.target.value;
    let produtosFiltrados = produtos;

    if (categoriaSelecionada) {
        produtosFiltrados = produtos.filter(p => p.categoria === categoriaSelecionada);
    }
    renderizarProdutos(produtosFiltrados);
});

buscaInput.addEventListener('input', (e) => {
    const termoDeBusca = e.target.value.toLowerCase();
    const produtosFiltrados = produtos.filter(p => 
        p.nome.toLowerCase().includes(termoDeBusca) ||
        p.descricao.toLowerCase().includes(termoDeBusca)
    );
    renderizarProdutos(produtosFiltrados);
});

// 5. Inicialização: Chama as funções para carregar a página
document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos(produtos);
    popularCategorias();
    renderizarCarrinho();
});

// Mensagem de funcionalidade "fake" para o botão de finalizar compra
document.getElementById('botao-finalizar-compra').addEventListener('click', () => {
    alert("Funcionalidade de compra ainda em desenvolvimento! Seu pedido seria de R$ " + valorTotalElemento.textContent);
});
// A PARTIR DAQUI VAMOS IMPLEMENTAR A LÓGICA DE LOGIN/PERFIL

// Variáveis e elementos do DOM para a tela de login
const botaoLogin = document.getElementById('botao-login');
const infoPerfilDiv = document.getElementById('info-perfil');
const nomeUsuarioSpan = document.getElementById('nome-usuario');
const emailUsuarioSpan = document.getElementById('email-usuario');
const perfilSecao = document.getElementById('perfil-secao');

// Variáveis de estado do usuário
let usuarioLogado = null; // null significa que nenhum usuário está logado

// Função para renderizar a tela de login ou o perfil
function renderizarPerfil() {
    if (usuarioLogado) {
        // Se o usuário está logado, mostra o perfil
        nomeUsuarioSpan.textContent = usuarioLogado.nome;
        emailUsuarioSpan.textContent = usuarioLogado.email;
        botaoLogin.textContent = 'Sair'; // Mudar o texto do botão para "Sair"
        infoPerfilDiv.style.display = 'block'; // Mostra as informações do perfil
    } else {
        // Se não há usuário logado, mostra o botão de login
        nomeUsuarioSpan.textContent = 'Visitante';
        emailUsuarioSpan.textContent = 'N/A';
        botaoLogin.textContent = 'Fazer Login'; // Mudar o texto do botão para "Fazer Login"
        infoPerfilDiv.style.display = 'none'; // Esconde as informações do perfil
    }
}

// Função que simula o processo de login
function simularLogin() {
    // Simulação: você pode pedir nome e email de verdade aqui com prompt()
    const nome = prompt("Digite seu nome:");
    if (nome) {
        const email = prompt("Digite seu email:");
        if (email) {
              const numero = prompt("digite seu numero :");
              if (numero) {
              
                      usuarioLogado = { nome: nome, email: email, numero: numero };
            alert(`Bem-vindo, ${nome}! Você está logado.`);
              }
        }
    }
    renderizarPerfil(); // Atualiza a tela de perfil
}

// Função de logout
function logout() {
    usuarioLogado = null;
    alert("Você foi desconectado com sucesso.");
    renderizarPerfil(); // Atualiza a tela de perfil
}

// Evento para o botão de login/sair
botaoLogin.addEventListener('click', () => {
    if (usuarioLogado) {
        logout(); // Se já estiver logado, faz logout
    } else {
        simularLogin(); // Se não estiver logado, inicia o processo de login
    }
});

// Inicialização: Chama a função para garantir que a tela de perfil esteja correta
// ao carregar a página pela primeira vez.
document.addEventListener('DOMContentLoaded', () => {
    renderizarPerfil();
});
// Cria um novo elemento de imagem
let img = document.createElement("img");

// Define o atributo src com o caminho da imagem
img.src = "caminho/para/sua/imagem.jpg";

// Define um atributo alt (texto alternativo)
img.alt = "Descrição da imagem";

// Adiciona a imagem a um elemento existente no DOM (por exemplo, uma div com id="container")
document.getElementById("container").appendChild(img);
