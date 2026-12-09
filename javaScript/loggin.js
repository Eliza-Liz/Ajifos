const supabaseClient = window.supabaseClient;

const entrarConta = document.getElementById("entrarConta");

const cadastrarConta = document.getElementById("cadastrarConta");

const modalEntrar = document.getElementById("modalEntrar");

const modalCadastrar = document.getElementById("modalCadastrar");

const fecharEntrar = document.getElementById("fecharEntrar");

const fecharCadastrar = document.getElementById("fecharCadastrar")

entrarConta.addEventListener("click", () => {
    modalEntrar.showModal();
});

fecharEntrar.addEventListener("click", () => {
    modalEntrar.close();
});

cadastrarConta.addEventListener("click", () => {
    modalCadastrar.showModal();
});

fecharCadastrar.addEventListener("click", () => {
    modalCadastrar.close();
});

document.addEventListener("DOMContentLoaded", () => {

    const supabaseClient = window.supabaseClient;

    const confirmarCadastro = document.getElementById("confirmarCadastro");

    confirmarCadastro.addEventListener("click", async () => {

        const email = document.getElementById("cadastroEmail").value;
        const senha = document.getElementById("cadastroSenha").value;
        const confirmarSenha = document.getElementById("confirmCadastroSenha").value;
        const nome = document.getElementById("userName").value;
        const nascimento = document.getElementById("nascData").value;

        if (!email || !senha || !confirmarSenha || !nome || !nascimento) {
            alert("Preencha todos os campos!");
            return;
        }

        if (senha !== confirmarSenha) {
            alert("As senhas não são iguais!");
            return;
        }

        if (senha.length < 6) {
            alert("A senha precisa ter pelo menos 6 caracteres!");
            return;
        }

        const { data, error } = await supabaseClient.auth.signUp({

            email: email,
            password: senha,

            options: {
                data: {
                    nome: nome,
                    nascimento: nascimento
                }
            }

        });

        if (error) {
            alert("Erro ao cadastrar: " + error.message);
            return;
        }

        alert("Cadastro realizado! Verifique seu email para confirmar a conta.");

        document.getElementById("modalCadastrar").close();

    });

    const confirmarEntrar = document.getElementById("confirmarEntrar");

    confirmarEntrar.addEventListener("click", async () => {

        const email = document.getElementById("loginEmail").value;
        const senha = document.getElementById("loginSenha").value;

        if (!email || !senha) {
            alert("Preencha email e senha!");
            return;
        }

        const { data, error } = await supabaseClient.auth.signInWithPassword({

            email: email,
            password: senha

        });

        if (error) {
            alert("Erro ao entrar: " + error.message);
            return;
        }

        alert("Login realizado com sucesso!");

        window.location.href = "index.html";

    });

    const entrarGoogle = document.getElementById("entrarGoogle");

    entrarGoogle.addEventListener("click", async () => {

        const { error } = await supabaseClient.auth.signInWithOAuth({

            provider: "google",

            options: {
                redirectTo: "https://eliza-liz.github.io/Ajifos/index.html"
            }

        });

        if (error) {
            alert("Erro ao entrar com Google: " + error.message);
        }

    });
});