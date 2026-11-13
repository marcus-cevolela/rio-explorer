
console.log("main.js foi carregado!");

// Catálogo oficial dos pontos turísticos
const pontosTuristicos = [
    // Museus
    { nome: "Museu do Amanhã", categoria: "Museus" },
    { nome: "Museu de Arte do Rio", categoria: "Museus" },
    { nome: "Museu Nacional de Belas Artes", categoria: "Museus" },

    // Parques
    { nome: "Parque Lage", categoria: "Parques" },
    { nome: "Jardim Botânico do Rio de Janeiro", categoria: "Parques" },

    // Monumentos
    { nome: "Cristo Redentor", categoria: "Monumentos" },
    { nome: "Pão de Açúcar", categoria: "Monumentos" },

    // Pontes
    { nome: "Ponte Rio-Niterói", categoria: "Pontes" },

    // Cultura
    { nome: "Theatro Municipal do Rio de Janeiro", categoria: "Cultura" },
    { nome: "Escadaria Selarón", categoria: "Cultura" },

    // Praias
    { nome: "Praia de Copacabana", categoria: "Praias" },
    { nome: "Praia de Ipanema", categoria: "Praias" },
    { nome: "Praia do Leme", categoria: "Praias" },
    { nome: "Arpoador", categoria: "Praias" },

    // Estádios
    { nome: "Estádio do Maracanã", categoria: "Estádios" },
    { nome: "Estádio São Januário", categoria: "Estádios" },
    { nome: "Estádio Nilton Santos", categoria: "Estádios" }
];

// Testa a busca de três atrações no Nominatim
async function testarBusca() {
    const nomes = [
        "Museu do Amanhã",
        "Jardim Botânico do Rio de Janeiro",
        "Estádio do Maracanã"
    ];

    for (const nome of nomes) {
        try {
            const resultado = await buscarPontoTuristico(nome);

            if (resultado) {
                console.log("Encontrado:", resultado);
            } else {
                console.log("Não encontrado:", nome);
            }

        } catch (erro) {
            console.error(`Erro ao buscar ${nome}:`, erro);
        }

        // Respeita o intervalo mínimo entre as consultas
        await new Promise(resolve => setTimeout(resolve, 1100));
    }
}

testarBusca();
