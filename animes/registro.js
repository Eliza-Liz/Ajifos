const SUPABASE_URL = "https://tgvycapxgrbhvkwuekyg.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_D8noYlA53Oz70Xxt0-ZEuA_NDJ9a_iV";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("Supabase conectado!");

const inputImagem = document.getElementById('image');
const labelPreview = document.querySelector('.imageInserir');

inputImagem.addEventListener('change', function(event) {
  const arquivo = event.target.files[0];

  if (arquivo) {
    // Gera a URL local da imagem
    const urlImagem = URL.createObjectURL(arquivo);
    
    // Aplica no CSS da label
    labelPreview.style.backgroundImage = `url('${urlImagem}')`;
    
    // Remove o sinal de '+' para não ficar em cima da foto
    labelPreview.textContent = ''; 
  }
});

const formAnime = document.getElementById("formAnime");

formAnime.addEventListener("submit", async (event) => {
    event.preventDefault();

    const arquivo = document.getElementById("image").files[0];

    let imagemUrl = null;

    // Enviar imagem para o Storage
    if (arquivo) {

        if (!arquivo.type.startsWith("image/")) {
            alert("Selecione um arquivo de imagem válido.");
            return;
        }

        if (arquivo.size > 5 * 1024 * 1024) {
            alert("A imagem deve ter no máximo 5 MB.");
            return;
        }

        const extensao = arquivo.name.split(".").pop().toLowerCase();
        const caminho = `${crypto.randomUUID()}.${extensao}`;

        const { error: erroImagem } = await supabaseClient
            .storage
            .from("animes")
            .upload(caminho, arquivo);

        if (erroImagem) {
            console.error("Erro ao enviar imagem:", erroImagem);
            alert("Erro ao enviar imagem: " + erroImagem.message);
            return;
        }

        // Obter endereço público da imagem
        const { data: imagemPublica } = supabaseClient
            .storage
            .from("animes")
            .getPublicUrl(caminho);

        imagemUrl = imagemPublica.publicUrl;
    }

    // Organizar os dados do anime
    const episodiosValor = document.getElementById("number").value;

    const anime = {
        nome: document.getElementById("nome").value,
        status: document.getElementById("status").value,
        estrelas: Number(document.getElementById("nota").value),
        descricao: document.getElementById("descricao").value,
        episodios: episodiosValor === "" ? null : Number(episodiosValor),
        estudio: document.getElementById("estudio").value,
        data_lancamento: document.getElementById("ano").value || null,
        image_url: imagemUrl
    };

    // Salvar dados na tabela
    const { error } = await supabaseClient
        .from("Animes")
        .insert([anime]);

    if (error) {
        console.error("Erro ao cadastrar:", error);
        alert("Não foi possível cadastrar: " + error.message);
        return;
    }

    alert("Anime cadastrado com sucesso!");
    formAnime.reset();
});

