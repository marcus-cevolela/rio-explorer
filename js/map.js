const map = L.map('map').setView([-22.9325, -43.2050], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);


// ÍCONES DOS MARCADORES

const iconesMarcadores = {
    "Museus": "museus",
    "Parques": "parques",
    "Monumentos": "monumentos",
    "Pontes": "pontes",
    "Cultura": "cultura",
    "Praias": "praias",
    "Estádios": "estadios"
};

// Cria o ícone personalizado do marcador
function criarIcone(categoria, estado) {
    return L.icon({
        iconUrl: `assets/markers/marcador-${iconesMarcadores[categoria]}-${estado}.svg`,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
}


// CONTROLE DOS MARCADORES

// Armazena os marcadores criados
const marcadoresTuristicos = [];

// Guarda o último marcador selecionado
let marcadorSelecionado = null;

// Guarda a categoria selecionada
let categoriaMarcadores = "Todos";

// Cria um marcador para cada ponto turístico encontrado
function criarMarcadores(pontos) {
    pontos.forEach(ponto => {
        const marcador = L.marker(
            [ponto.latitude, ponto.longitude],
            {
                icon: criarIcone(ponto.categoria, "normal")
            }
        );

        // Adiciona as informações da atração ao popup
        marcador.bindPopup(`
            <div class="popup-conteudo">
                <img
                    class="popup-imagem"
                    src="${ponto.imagem}"
                    alt="${ponto.nome}"
                >

                <div class="popup-informacoes">
                    <span class="popup-categoria">${ponto.categoria}</span>
                    <h3>${ponto.nome}</h3>
                    <p class="popup-endereco">${ponto.endereco}</p>
                    <p class="popup-descricao">${ponto.descricao}</p>
                </div>
            </div>
        `);

        // Destaca o marcador quando ele é selecionado
        marcador.on("click", () => {
            if (marcadorSelecionado) {
                marcadorSelecionado.setIcon(
                    criarIcone(marcadorSelecionado.pontoCategoria, "normal")
                );
            }

            marcador.setIcon(criarIcone(ponto.categoria, "selecionado"));

            marcador.pontoCategoria = ponto.categoria;
            marcadorSelecionado = marcador;

            // Destaca o card correspondente na lista
            selecionarCard(ponto.nome);
        });

        // Volta ao estado normal quando o popup é fechado
        marcador.on("popupclose", () => {
            marcador.setIcon(criarIcone(ponto.categoria, "normal"));

            if (marcadorSelecionado === marcador) {
                marcadorSelecionado = null;
            }
        });

        // Guarda o marcador e as informações da atração
        marcadoresTuristicos.push({
            marcador: marcador,
            categoria: ponto.categoria,
            nome: ponto.nome
        });

        // Adiciona ao mapa somente se corresponder ao filtro atual
        if (
            categoriaMarcadores === "Todos" ||
            categoriaMarcadores === ponto.categoria
        ) {
            marcador.addTo(map);
        }
    });
}


// FILTROS DOS MARCADORES

// Filtra os marcadores pela categoria selecionada
function filtrarMarcadores(categoria) {
    categoriaMarcadores = categoria;

    // Verifica se o marcador selecionado pertence à categoria
    if (
        marcadorSelecionado &&
        categoria !== "Todos" &&
        marcadorSelecionado.pontoCategoria !== categoria
    ) {
        // Restaura o ícone do marcador
        marcadorSelecionado.setIcon(
            criarIcone(marcadorSelecionado.pontoCategoria, "normal")
        );

        // Fecha o popup do marcador
        marcadorSelecionado.closePopup();

        marcadorSelecionado = null;

        // Remove o destaque do card correspondente
        selecionarCard(null);
    }

    marcadoresTuristicos.forEach(item => {
        if (categoria === "Todos" || item.categoria === categoria) {
            item.marcador.addTo(map);
        } else {
            map.removeLayer(item.marcador);
        }
    });
}


// INTERAÇÃO COM A LISTA

// Abre o popup de uma atração selecionada na lista
function abrirPopupPonto(nome) {
    const pontoEncontrado = marcadoresTuristicos.find(item => {
        return item.nome === nome;
    });

    if (!pontoEncontrado) return;

    const marcador = pontoEncontrado.marcador;

    // Restaura o ícone do marcador anteriormente selecionado
    if (marcadorSelecionado) {
        marcadorSelecionado.setIcon(
            criarIcone(marcadorSelecionado.pontoCategoria, "normal")
        );
    }

    // Destaca o marcador selecionado
    marcador.pontoCategoria = pontoEncontrado.categoria;
    marcador.setIcon(criarIcone(pontoEncontrado.categoria, "selecionado"));

    marcadorSelecionado = marcador;

    // Centraliza o mapa e abre o popup
    map.setView(marcador.getLatLng(), 15);
    marcador.openPopup();
}