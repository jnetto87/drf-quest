import { unidade1 as saasU1 } from './api-saas/unidade-1/unidade1.js';
import { unidade2 as saasU2 } from './api-saas/unidade-2/unidade2.js';
import { unidade3 as saasU3 } from './api-saas/unidade-3/unidade3.js';
import { unidade4 as saasU4 } from './api-saas/unidade-4/unidade4.js';

// Hub de minicursos, igual ao PostgreSQL Quest: trilhas paralelas, cada uma
// com pré-requisito de seção. Novo minicurso = pasta nova + entrada aqui.
export const minicursos = [
  {
    id: 'api-saas',
    titulo: 'API pra SaaS',
    descricao: 'Multi-tenant, check-in por QR Code e Pix com webhook — o que separa um sistema de um produto.',
    cor: '#f0b858',
    preRequisitoSecao: 2,
    unidades: [saasU1, saasU2, saasU3, saasU4],
  },
];

export function flattenDescobrir() {
  const flat = [];
  for (const minicurso of minicursos) {
    for (const unidade of minicurso.unidades) {
      for (const licao of unidade.licoes) {
        flat.push({
          licao,
          unidade,
          secao: { numero: '·', titulo: minicurso.titulo },
          minicurso,
        });
      }
    }
  }
  return flat;
}
