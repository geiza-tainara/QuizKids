// ========================================
// CONFIGURAÇÃO DO SUPABASE
// ========================================

const SUPABASE_URL = "COLE_AQUI_SUA_PROJECT_URL";
const SUPABASE_ANON_KEY = "COLE_AQUI_SUA_CHAVE_PUBLICA";

const { createClient } = supabase;

window.db = createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("Supabase conectado com sucesso!");
