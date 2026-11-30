import { get, set } from 'idb-keyval';

const KEY = 'drf-quest-sync-credenciais-v1';

export async function carregarCredenciais() {
  const salvo = await get(KEY);
  return salvo || { usuario: '', pin: '' };
}

export async function salvarCredenciais({ usuario, pin }) {
  await set(KEY, { usuario, pin });
}
