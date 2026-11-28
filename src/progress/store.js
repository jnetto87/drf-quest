import { get, set } from 'idb-keyval';

const KEY = 'drf-quest-progress-v1';

const estadoInicial = {
  xp: 0,
  streak: 0,
  ultimoEstudoISO: null, // data (YYYY-MM-DD) do último dia em que ele estudou
  licoesConcluidas: {}, // { [licaoId]: { concluidaEm, acertos, total } }
  exerciciosErrados: {}, // { [exercicioId]: quantidadeDeErros } — alimenta o filtro "refazer o que errei"
  exerciciosRespondidos: 0,
  acertosTotais: 0,
};

let cache = null;

export async function carregarProgresso() {
  if (cache) return cache;
  const salvo = await get(KEY);
  cache = salvo ? { ...estadoInicial, ...salvo } : { ...estadoInicial };
  return cache;
}

async function salvar(novoEstado) {
  cache = novoEstado;
  await set(KEY, novoEstado);
  return novoEstado;
}

function hojeISO() {
  return new Date().toISOString().slice(0, 10);
}

function diasEntre(aISO, bISO) {
  const a = new Date(aISO + 'T00:00:00');
  const b = new Date(bISO + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

// Chama isso uma vez quando o estudante conclui qualquer exercício no dia.
export async function registrarEstudoHoje() {
  const estado = await carregarProgresso();
  const hoje = hojeISO();
  if (estado.ultimoEstudoISO === hoje) return estado; // já contou hoje

  let novoStreak = 1;
  if (estado.ultimoEstudoISO) {
    const diff = diasEntre(estado.ultimoEstudoISO, hoje);
    if (diff === 1) novoStreak = estado.streak + 1; // estudou ontem, mantém sequência
    // diff > 1 => quebrou a sequência, volta pra 1
  }

  return salvar({ ...estado, streak: novoStreak, ultimoEstudoISO: hoje });
}

export async function registrarRespostaExercicio({ exercicioId, correto, xpPorAcerto = 10 }) {
  const estado = await carregarProgresso();
  await registrarEstudoHoje();
  const atualizado = { ...cache };

  atualizado.exerciciosRespondidos += 1;
  if (correto) {
    atualizado.acertosTotais += 1;
    atualizado.xp += xpPorAcerto;
  } else {
    atualizado.exerciciosErrados = {
      ...atualizado.exerciciosErrados,
      [exercicioId]: (atualizado.exerciciosErrados[exercicioId] || 0) + 1,
    };
  }

  return salvar(atualizado);
}

export async function registrarLicaoConcluida({ licaoId, acertos, total }) {
  const estado = await carregarProgresso();
  const atualizado = {
    ...estado,
    licoesConcluidas: {
      ...estado.licoesConcluidas,
      [licaoId]: { concluidaEm: new Date().toISOString(), acertos, total },
    },
  };
  return salvar(atualizado);
}

export function licaoEstaConcluida(progresso, licaoId) {
  return Boolean(progresso.licoesConcluidas[licaoId]);
}

export async function resetarProgresso() {
  return salvar({ ...estadoInicial });
}
