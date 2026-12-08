const supabaseBusca = window.supabaseClient;

console.log("listar-animes.js carregou!");


const formBusca = document.getElementById("formBusca");
const campoBusca = document.getElementById("campo-de-busca");
const modalBusca = document.getElementById("modalBusca");

console.log("Formulário encontrado:", formBusca);

supabaseBusca.auth.getSession().then(({ data, error }) => {
    console.log("Sessão atual:", data.session);
    console.log("Erro da sessão:", error);
});

async function carregarAnimes(nomePesquisado) {
    const lista = document.getElementById("listaAnimes");
    const modelo = document.getElementById("modeloAnime");
    const nome = nomePesquisado.trim();

    if (!nome) {
        alert("Digite o nome de um anime para pesquisar.");
        return;
    }

    lista.innerHTML = "Pesquisando...";

    const { data: animes, error } = await supabaseBusca
        .from("Animes")
        .select("*")
        .ilike("nome", `%${nome}%`)
        .order("nome", { ascending: true });

    if (error) {
        console.error("Erro ao buscar animes:", error);
        lista.textContent = "Não foi possível carregar os animes.";
        modalBusca.showModal();
        return;
    }

    console.log("Animes encontrados:", animes);

    lista.innerHTML = "";

    if (animes.length === 0) {
        lista.textContent = "Nenhum anime encontrado.";
        modalBusca.showModal();
        return;
    }

    animes.forEach((anime) => {
        const cartao = modelo.content.cloneNode(true);

        cartao.querySelector(".imagem-anime").src = anime.image_url || "";
        cartao.querySelector(".imagem-anime").alt = anime.nome;
        cartao.querySelector(".nome-anime").textContent = anime.nome;
        cartao.querySelector(".status-anime").textContent = anime.status || "";

        cartao.querySelector(".nota-anime").textContent =
            anime.estrelas
                ? "★".repeat(anime.estrelas) + "☆".repeat(5 - anime.estrelas)
                : "";

        cartao.querySelector(".descricao-anime").textContent =
            anime.descricao || "";

        cartao.querySelector(".episodios-anime").textContent =
            "Nº de episódios: " + (anime.episodios ?? "Não informado");

        const botao = cartao.querySelector(".adicionar-anime");

        botao.addEventListener("click", () => {
            adicionarColecao(anime.id, botao);
        });

        lista.appendChild(cartao);
    }); 

    // Abre os resultados sobre a página atual
    modalBusca.showModal();
}

formBusca.addEventListener("submit", (event) => {
    event.preventDefault();

    console.log("Botão Buscar foi acionado!");

    carregarAnimes(campoBusca.value);
});


// Adicionar anime à coleção pessoal
async function adicionarColecao(animeId, botao) {

    const { data, error: erroSessao } =
        await supabaseBusca.auth.getSession();

    if (erroSessao || !data.session) {
        alert("Você precisa entrar na sua conta para adicionar animes.");
        return;
    }

    const usuarioLogado = data.session.user;

    const { error } = await supabaseBusca
        .from("MinhaColecaoAnimes")
        .insert({
            user_id: usuarioLogado.id,
            anime_id: animeId
        });

    if (error) {
        if (error.code === "23505") {
            alert("Esse anime já está na sua coleção!");
        } else {
            console.error("Erro ao adicionar anime:", error);
            alert("Não foi possível adicionar: " + error.message);
        }
        return;
    }

    alert("Anime adicionado à sua coleção!");

    botao.textContent = "Adicionado!";
    botao.disabled = true;
}

const fecharBusca = document.getElementById("fecharBusca");

fecharBusca.addEventListener("click", () => {
    modalBusca.close();
});