
const supabaseColecao = window.supabaseClient;

async function carregarMinhaColecao() {
    const lista = document.getElementById("listaAnimes");
    const modelo = document.getElementById("modeloAnime");

    // Verificar usuário logado
    const { data: { session }, error: erroSessao } =
        await supabaseColecao.auth.getSession();

    if (erroSessao) {
        console.error("Erro ao verificar sessão:", erroSessao);
        lista.textContent = "Não foi possível verificar seu login.";
        return;
    }

    if (!session) {
        lista.textContent = " Entre na sua conta para visualizar sua coleção.";
        return;
    }
    
    
    // Buscar os animes da coleção do usuário
    const { data: colecao, error } = await supabaseColecao
        .from("MinhaColecaoAnimes")
        .select(`
            id,
            status,
            episodios_assistidos,
            favorito,
            anime:Animes (
                id,
                nome,
                descricao,
                episodios,
                image_url,
                estudio,
                data_lancamento
            )
        `)
        .eq("user_id", session.user.id)
        .order("data_adicionado", { ascending: false });

    if (error) {
        console.error("Erro ao carregar coleção:", error);
        lista.textContent = "Não foi possível carregar sua coleção.";
        return;
    }

    lista.innerHTML = "";

    

    function identificarStatus(registro) {
        const assistidos = registro.episodios_assistidos ?? 0;
        const total = registro.anime.episodios;

            if (assistidos === 0) {
                return "planejado";
            }

            if (total !== null && assistidos >= total) {
                return "concluido";
            }
        return "emAndamento";
    }

    // Identifica a aba selecionada
    const parametros = new URLSearchParams(window.location.search);
    const statusFiltro = parametros.get("status");

    // Filtra os animes
    const animesFiltrados = statusFiltro
        ? colecao.filter(registro =>
            identificarStatus(registro) === statusFiltro
        )
        : colecao;

    if (animesFiltrados.length === 0) {
        lista.textContent = "Nenhum anime encontrado nesta categoria.";
        return;
    }

    animesFiltrado.forEach((registro) => {
        const anime = registro.anime;

        if (!anime) return;

        const cartao = modelo.content.cloneNode(true);

        cartao.querySelector(".imagem-anime").src =
            anime.image_url || "";

        cartao.querySelector(".imagem-anime").alt = anime.nome;

        cartao.querySelector(".nome-anime").textContent =
            anime.nome;

        cartao.querySelector(".status-anime").textContent =
            registro.status || "Planejado";

        cartao.querySelector(".nota-anime").textContent =
            registro.estrelas
                ? "★".repeat(registro.estrelas) +
                  "☆".repeat(5 - registro.estrelas)
                : "Sem avaliação";

        cartao.querySelector(".episodios-anime").textContent =
            "Episódios assistidos: " +
            (registro.episodios_assistidos ?? 0) +
            " / " +
            (anime.episodios ?? "Não informado");

        cartao.querySelector(".descricao-anime").textContent =
            anime.descricao || "";

        const botaoEp = cartao.querySelector(".adicionar-episodio");

        botaoEp.addEventListener("click", () => {
            adicaoEp(registro, anime);
        });

        const botaoAtualizacao = cartao.querySelector(".novaAtualizacao");

        botaoAtualizacao.addEventListener("click", () => {
            abrirAtualizacao(registro);
        });

        lista.appendChild(cartao);
    });
}


async function adicaoEp(registro, anime) {

    if (registro.episodios_assistidos >= anime.episodios) {
        alert("Você já assistiu todos os episódios!");
        return;
    }

    const novaQuantidade = registro.episodios_assistidos + 1;

    const { error } = await supabaseColecao
        .from("MinhaColecaoAnimes")
        .update({
            episodios_assistidos: novaQuantidade
        })
        .eq("id", registro.id);

    if (error) {
        console.error("Erro ao atualizar episódios:", error);
        alert("Não foi possível atualizar os episódios.");
        return;
    }

    registro.episodios_assistidos = novaQuantidade;

    console.log("Episódios assistidos:", novaQuantidade);
}


carregarMinhaColecao();

const modalAtualizacao = document.getElementById("modalAtualizacao");
const formAtualizacao = document.getElementById("formAtualizacao");
const fecharAtualizacao = document.getElementById("fecharAtualizacao");

let registroAtual = null;

// Abrir a janela com os dados atuais do anime
function abrirAtualizacao(registro) {

    registroAtual = registro;

    document.getElementById("escolhaStatus").value =
        registro.status || "Planejado";

    document.getElementById("progresso").value =
        registro.episodios_assistidos ?? 0;

    document.getElementById("dataInicio").value =
        registro.data_inicio || "";

    document.getElementById("dataTermino").value =
        registro.data_termino || "";

    modalAtualizacao.showModal();
}

// Fechar a janela
fecharAtualizacao.addEventListener("click", () => {
    modalAtualizacao.close();
});

formAtualizacao.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (!registroAtual) return;

    const novoStatus =
        document.getElementById("escolhaStatus").value;

    const novoProgresso =
        Number(document.getElementById("progresso").value);

    const novaDataInicio =
        document.getElementById("dataInicio").value || null;

    const novaDataTermino =
        document.getElementById("dataTermino").value || null;

    const { error } = await supabaseColecao
        .from("MinhaColecaoAnimes")
        .update({
            status: novoStatus,
            episodios_assistidos: novoProgresso,
            data_inicio: novaDataInicio,
            data_termino: novaDataTermino
        })
        .eq("id", registroAtual.id);

    if (error) {
        console.error("Erro ao atualizar registro:", error);
        alert("Não foi possível salvar as alterações.");
        return;
    }

    modalAtualizacao.close();

    carregarMinhaColecao();
});