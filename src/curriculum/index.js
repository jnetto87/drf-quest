import { unidade1 } from './unidade1.js';
import { unidade2 } from './unidade2.js';

// v1: só a Seção 1, juntando as unidades já prontas. Unidades novas (3-4 lições cada)
// entram aqui dentro do array "unidades" dela, e uma Seção 2 vira um novo objeto no array abaixo.
export const secoes = [
  {
    id: 'secao-1',
    numero: 1,
    titulo: 'Fundamentos de APIs com Django REST Framework',
    descricao: 'Da teoria de API até os primeiros recursos do DRF.',
    unidades: [unidade1, unidade2],
  },
];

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
