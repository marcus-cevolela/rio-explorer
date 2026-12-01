// CATÁLOGO OFICIAL DOS 17 PONTOS TURÍSTICOS

const pontosTuristicos = [
    // Museus
    {
        nome: "Museu do Amanhã",
        categoria: "Museus",
        descricao: "Museu de ciências que convida a pensar o futuro do planeta, instalado em um prédio futurista do arquiteto Santiago Calatrava na Praça Mauá.",
        imagem: "assets/imgs/museu-do-amanha.webp"
    },
    {
        nome: "Museu de Arte do Rio",
        categoria: "Museus",
        descricao: "Arte e história do Rio reunidas na Praça Mauá, com um terraço de vista para a Baía de Guanabara.",
        imagem: "assets/imgs/museu-de-arte-do-rio.webp"
    },
    {
        nome: "Museu Nacional de Belas Artes",
        categoria: "Museus",
        descricao: "Grande acervo de arte brasileira do século XIX, em um prédio histórico da Cinelândia, no Centro.",
        imagem: "assets/imgs/museu-nacional-belas-artes.webp"
    },

    // Parques
    {
        nome: "Parque Lage",
        categoria: "Parques",
        descricao: "Palacete e jardins aos pés do Corcovado, na entrada da Floresta da Tijuca.",
        imagem: "assets/imgs/parque-lage.webp"
    },
    {
        nome: "Jardim Botânico do Rio de Janeiro",
        categoria: "Parques",
        descricao: "Fundado em 1808 por Dom João VI, reúne milhares de espécies de plantas e a famosa aleia de palmeiras-imperiais.",
        imagem: "assets/imgs/jardim-botanico.webp"
    },

    // Monumentos
    {
        nome: "Cristo Redentor",
        categoria: "Monumentos",
        descricao: "Estátua de 30 metros no alto do Corcovado, uma das Sete Maravilhas do Mundo Moderno.",
        imagem: "assets/imgs/cristo-redentor.webp"
    },
    {
        nome: "Pão de Açúcar",
        categoria: "Monumentos",
        descricao: "Morro de 396 metros na entrada da Baía de Guanabara, acessado pelo bondinho inaugurado em 1912.",
        imagem: "assets/imgs/pao-de-acucar.webp"
    },

    // Pontes
    {
        nome: "Ponte Rio-Niterói",
        categoria: "Pontes",
        descricao: "Com cerca de 13 km de extensão, liga o Rio de Janeiro a Niterói sobre a Baía de Guanabara desde 1974.",
        imagem: "assets/imgs/ponte-rio-niteroi.webp"
    },

    // Cultura
    {
        nome: "Theatro Municipal do Rio de Janeiro",
        categoria: "Cultura",
        descricao: "Inaugurado em 1909 na Cinelândia, é um dos principais teatros do país, com arquitetura inspirada na Ópera de Paris.",
        imagem: "assets/imgs/theatro-municipal.webp"
    },
    {
        nome: "Escadaria Selarón",
        categoria: "Cultura",
        descricao: "Escadaria entre a Lapa e Santa Teresa, coberta de azulejos coloridos de vários países pelo artista chileno Jorge Selarón.",
        imagem: "assets/imgs/escadaria-selaron.webp"
    },

    // Praias
    {
        nome: "Praia de Copacabana",
        categoria: "Praias",
        descricao: "Cerca de 4 km de areia e o famoso calçadão de ondas em preto e branco.",
        imagem: "assets/imgs/praia-copacabana.webp"
    },
    {
        nome: "Praia de Ipanema",
        categoria: "Praias",
        descricao: "Famosa pelo pôr do sol e pela vista do Morro Dois Irmãos.",
        imagem: "assets/imgs/praia-ipanema.webp"
    },
    {
        nome: "Praia do Leme",
        categoria: "Praias",
        descricao: "Trecho mais tranquilo, no começo da orla de Copacabana.",
        imagem: "assets/imgs/praia-leme.webp"
    },
    {
        nome: "Arpoador",
        categoria: "Praias",
        descricao: "Pedra entre Copacabana e Ipanema, ponto clássico para ver o pôr do sol.",
        imagem: "assets/imgs/arpoador.webp"
    },

    // Estádios
    {
        nome: "Estádio do Maracanã",
        categoria: "Estádios",
        descricao: "Inaugurado para a Copa do Mundo de 1950, é um dos estádios de futebol mais famosos do mundo.",
        imagem: "assets/imgs/maracana.webp"
    },
    {
        nome: "Estádio São Januário",
        categoria: "Estádios",
        descricao: "Casa do Vasco da Gama, foi inaugurado em 1927 na Zona Norte do Rio.",
        imagem: "assets/imgs/sao-januario.webp"
    },
    {
        nome: "Estádio Nilton Santos",
        categoria: "Estádios",
        descricao: "Conhecido como Engenhão, foi inaugurado em 2007 para os Jogos Pan-Americanos e é a casa do Botafogo.",
        imagem: "assets/imgs/nilton-santos.webp"
    }
];


// ELEMENTOS DA LISTA

const listaPontos = document.getElementById("lista-itens");
const totalPontos = document.getElementById("total-pontos");
const categoriaAtual = document.getElementById("categoria-atual");
const botoesCategoria = document.querySelectorAll(".filtro-categoria");

// Guarda a categoria selecionada
let categoriaSelecionada = "Todos";


// PONTOS ENCONTRADOS NA API

const pontosEncontrados = [];


// CARD SELECIONADO

// Guarda o último card selecionado
let cardSelecionado = null;

// Seleciona um card pelo nome da atração
function selecionarCard(nome) {
    if (cardSelecionado) {
        cardSelecionado.classList.remove("selecionado");
    }

    const cards = document.querySelectorAll(".card-ponto");

    const card = Array.from(cards).find(card => {
        return card.dataset.nome === nome;
    });

    if (!card) {
        cardSelecionado = null;
        return;
    }

    card.classList.add("selecionado");
    cardSelecionado = card;
}


// CARDS DOS PONTOS TURÍSTICOS

// Adiciona um ponto turístico à lista
function adicionarCard(ponto) {
    const card = document.createElement("article");
    card.classList.add("card-ponto");

    // Identifica a categoria e o nome do card
    card.dataset.categoria = ponto.categoria;
    card.dataset.nome = ponto.nome;

    card.innerHTML = `
        <h3>
            ${ponto.nome}
            <span class="card-categoria">— ${ponto.categoria}</span>
        </h3>

        <p class="card-endereco">${ponto.endereco}</p>

        <p class="card-descricao">${ponto.descricao}</p>
    `;

    listaPontos.appendChild(card);

    // Abre o popup e destaca o card selecionado
    card.addEventListener("click", () => {
        selecionarCard(ponto.nome);
        abrirPopupPonto(ponto.nome);
    });

    // Aplica o filtro atual ao novo card
    aplicarFiltro(categoriaSelecionada);
}


// FILTROS DE CATEGORIAS

// Filtra os pontos turísticos pela categoria
function aplicarFiltro(categoria) {
    categoriaSelecionada = categoria;

    // Filtra os cards da lista
    const cards = document.querySelectorAll(".card-ponto");

    cards.forEach(card => {
        if (categoria === "Todos" || card.dataset.categoria === categoria) {
            card.hidden = false;
        } else {
            card.hidden = true;
        }
    });

    // Obtém os pontos correspondentes à categoria
    const pontosFiltrados = categoria === "Todos"
        ? pontosEncontrados
        : pontosEncontrados.filter(ponto => ponto.categoria === categoria);

    // Atualiza a quantidade de locais exibidos
    totalPontos.textContent = `${pontosFiltrados.length} locais`;

    // Atualiza o texto da categoria
    categoriaAtual.textContent = categoria === "Todos"
        ? "em todas as categorias"
        : `em ${categoria}`;

    // Atualiza os marcadores do mapa
    filtrarMarcadores(categoria);
}

// Configura os botões de filtro
botoesCategoria.forEach(botao => {
    botao.addEventListener("click", () => {

        // Remove o estado ativo dos outros botões
        botoesCategoria.forEach(botao => {
            botao.classList.remove("ativo");
        });

        // Ativa o botão selecionado
        botao.classList.add("ativo");

        // Aplica o filtro escolhido
        aplicarFiltro(botao.dataset.categoria);
    });
});


// CARREGAMENTO DOS PONTOS TURÍSTICOS

async function carregarPontosTuristicos() {
    for (const ponto of pontosTuristicos) {
        try {
            const resultado = await buscarPontoTuristico(ponto.nome);

            if (resultado) {
                const pontoEncontrado = {
                    ...ponto,
                    latitude: Number(resultado.lat),
                    longitude: Number(resultado.lon),
                    endereco: resultado.display_name,
                    osmId: resultado.osm_id,
                    osmType: resultado.osm_type
                };

                pontosEncontrados.push(pontoEncontrado);

                // Exibe o marcador e adiciona o card assim que a atração é encontrada
                criarMarcadores([pontoEncontrado]);
                adicionarCard(pontoEncontrado);

                console.log("Encontrado:", ponto.nome);
            } else {
                console.log("Não encontrado:", ponto.nome);
            }

        } catch (erro) {
            console.error(`Erro ao buscar ${ponto.nome}:`, erro);
        }

        // Aguarda antes de realizar a próxima consulta
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log("Lista completa:", pontosEncontrados);
}

carregarPontosTuristicos();