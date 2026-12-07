async function carregarAnimes() {

    const lista = document.getElementById("listaAnimes");
    const modelo = document.getElementById("modeloAnime");

    const { data: animes, error } = await supabaseClient
        .from("Animes")
        .select("*")
        .order("nome", { ascending: true });

    if (error) {
        console.error("Erro ao buscar animes:", error);
        lista.textContent = "Não foi possível carregar os animes.";
        return;
    }

    lista.innerHTML = "";

    animes.forEach((anime) => {

        const cartao = modelo.content.cloneNode(true);

        cartao.querySelector(".imagem-anime").src =
            anime.image_url || "";

        cartao.querySelector(".imagem-anime").alt =
            anime.nome;

        cartao.querySelector(".nome-anime").textContent =
            anime.nome;

        const statusFormatado = {
            emAndamento: "Em andamento",
            concluido: "Concluído",
            planejado: "Planejado"
        };

        cartao.querySelector(".status-anime").textContent =
            statusFormatado[anime.status] || anime.status;

        cartao.querySelector(".nota-anime").textContent =
            "★".repeat(anime.estrelas) +
            "☆".repeat(5 - anime.estrelas) +
            " (" + anime.estrelas + "/5)";

        cartao.querySelector(".descricao-anime").textContent =
            anime.descricao || "";

        cartao.querySelector(".episodios-anime").textContent =
            "Nº de episódios: " + (anime.episodios ?? "Não informado");

        lista.appendChild(cartao);
    });
}

carregarAnimes();