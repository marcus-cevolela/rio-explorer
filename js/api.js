
console.log("api.js foi carregado!");

// Busca uma atração pelo nome usando o Nominatim
async function buscarPontoTuristico(nome) {
    const parametros = new URLSearchParams({
        q: `${nome}, Rio de Janeiro, Brasil`,
        format: "jsonv2",
        limit: "1",
        addressdetails: "1",
        countrycodes: "br"
    });

    const resposta = await fetch(
        `https://nominatim.openstreetmap.org/search?${parametros}`
    );

    if (!resposta.ok) {
        throw new Error(`Erro na consulta: ${resposta.status}`);
    }

    const dados = await resposta.json();

    // Retorna o primeiro resultado ou null se não encontrar
    return dados.length > 0 ? dados[0] : null;
}
