import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const chaveAnon = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Se o .env ainda não foi configurado, o cliente fica null e a tela de
// sincronização avisa isso em vez de quebrar o app inteiro.
export const supabase = url && chaveAnon ? createClient(url, chaveAnon) : null;

export const SYNC_CONFIGURADO = Boolean(supabase);
