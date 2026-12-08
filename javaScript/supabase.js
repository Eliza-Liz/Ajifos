const SUPABASE_URL = "https://tgvycapxgrbhvkwuekyg.supabase.co";

const SUPABASE_ANON_KEY = "SUA_CHAVE_PUBLICAVEL";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("Supabase conectado!");

