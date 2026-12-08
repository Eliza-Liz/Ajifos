const SUPABASE_URL = "https://tgvycapxgrbhvkwuekyg.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_D8noYlA53Oz70Xxt0-ZEuA_NDJ9a_iV";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("Supabase conectado!");

window.supabaseClient.auth.getSession().then(({ data, error }) => {
    console.log("Verificação da sessão:", data.session);
    console.log("Erro:", error);
});
