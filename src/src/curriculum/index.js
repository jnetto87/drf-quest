import { secao1 } from './secao-1/index.js';

// Cada seção nova vira uma pasta própria (secao-2/, secao-3/...) com um index.js
// igual esse, e entra aqui no array. Cada unidade dentro dela também é uma pasta
// própria (unidade-1/, unidade-2/...), igual já está organizado dentro de secao-1/.
export const secoes = [secao1];

// Achata seções > unidades > lições numa lista única, na ordem em que aparecem.
// É essa ordem que define o desbloqueio sequencial da trilha.
export function flattenLicoes() {
  const flat = [];
  for (const secao of secoes) {
    for (const unidade of secao.unidades) {
      for (const licao of unidade.licoes) {
        flat.push({ licao, unidade, secao });
      }
    }
  }
  return flat;
}

// Soma quantas lições e exercícios existem no currículo inteiro — usado nos
// cartões de progresso (ex: modal de XP no cabeçalho).
export function contarTotais() {
  let licoes = 0;
  let exercicios = 0;
  for (const secao of secoes) {
    for (const unidade of secao.unidades) {
      licoes += unidade.licoes.length;
      for (const licao of unidade.licoes) {
        exercicios += licao.exercicios.length;
      }
    }
  }
  return { licoes, exercicios };
}
