// ========================================
// QUIZKIDS - CONEXÃO COM SUPABASE
// ========================================

const SUPABASE_URL = "https://aifuxvepqsqfaxchrhee.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_j_M8IJR1A70bxMO1uZ1sUw_8swpdLnJ";

const { createClient } = supabase;

window.db = createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("Supabase conectado com sucesso!");
