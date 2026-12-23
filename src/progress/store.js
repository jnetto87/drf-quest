import { get, set } from 'idb-keyval';

const KEY = 'drf-quest-progress-v1';

const estadoInicial = {
  xp: 0,
  streak: 0,
  ultimoEstudoISO: null, // data (YYYY-MM-DD) do último dia em que ele estudou
  diasEstudados: [], // ['2026-11-24', '2026-11-25', ...] — alimenta o grid semanal do modal de sequência
  licoesConcluidas: {}, // { [licaoId]: { concluidaEm, acertos, total } }
  exerciciosErrados: {}, // { [exercicioId]: quantidadeDeErros } — alimenta o filtro "refazer o que errei"
  exerciciosRespondidos: 0,
  acertosTotais: 0,
  atualizadoEm: null, // ISO datetime da última alteração local — usado no last-write-wins da sincronização
};

let cache = null;

export async function carregarProgresso() {
  if (cache) return cache;
  const salvo = await get(KEY);
  cache = salvo ? { ...estadoInicial, ...salvo } : { ...estadoInicial };
  return cache;
}

async function salvar(novoEstado) {
  const comCarimbo = { ...novoEstado, atualizadoEm: new Date().toISOString() };
  cache = comCarimbo;
  await set(KEY, comCarimbo);
  return comCarimbo;
}

// Usado só pela sincronização: substitui o progresso local inteiro por um vindo
// da nuvem, sem mexer no carimbo de tempo (ele já vem preenchido do servidor).
export async function substituirProgresso(novoEstado) {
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

  const diasEstudados = estado.diasEstudados.includes(hoje)
    ? estado.diasEstudados
    : [...estado.diasEstudados, hoje];

  return salvar({ ...estado, streak: novoStreak, ultimoEstudoISO: hoje, diasEstudados });
}

// apenasXp: acerto no retry soma só o XP (metade), sem contar de novo nas
// estatísticas de respondidos/acertos — o erro já foi registrado na 1ª tentativa.
export async function registrarRespostaExercicio({ exercicioId, correto, xpPorAcerto = 10, apenasXp = false }) {
  const estado = await carregarProgresso();
  await registrarEstudoHoje();
  const atualizado = { ...cache };

  if (apenasXp) {
    if (correto) atualizado.xp += xpPorAcerto;
    return salvar(atualizado);
  }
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

// Marcos de XP a cada 175 pontos: ao bater um marco, o "próximo marco" avança mais 175.
export function proximoMarcoXP(xp, passo = 175) {
  if (xp % passo === 0) return xp + passo;
  return Math.ceil(xp / passo) * passo;
}

const DIAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']; // Dom, Seg, Ter, Qua, Qui, Sex, Sáb

// Retorna os 7 dias da semana atual (domingo a sábado), marcando quais foram estudados.
export function obterSemanaAtual(diasEstudados) {
  const hoje = new Date();
  const hojeISOAtual = hojeISO();
  const domingo = new Date(hoje);
  domingo.setDate(hoje.getDate() - hoje.getDay());

  const semana = [];
  for (let i = 0; i < 7; i++) {
    const dia = new Date(domingo);
    dia.setDate(domingo.getDate() + i);
    const iso = dia.toISOString().slice(0, 10);
    semana.push({
      letra: DIAS_SEMANA[i],
      estudado: diasEstudados.includes(iso),
      hoje: iso === hojeISOAtual,
    });
  }
  return semana;
}
