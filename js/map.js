
const map = L.map('map').setView([-22.9325, -43.2050], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Relaciona cada categoria ao nome do arquivo SVG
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

// Guarda o último marcador selecionado
let marcadorSelecionado = null;

// Cria um marcador para cada ponto turístico encontrado
function criarMarcadores(pontos) {
    pontos.forEach(ponto => {
        const marcador = L.marker(
            [ponto.latitude, ponto.longitude],
            {
                icon: criarIcone(ponto.categoria, "normal")
            }
        );

        marcador.addTo(map);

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
        });

        // Volta ao estado normal quando o popup é fechado
        marcador.on("popupclose", () => {
            marcador.setIcon(criarIcone(ponto.categoria, "normal"));

            if (marcadorSelecionado === marcador) {
                marcadorSelecionado = null;
            }
        });
    });
}
