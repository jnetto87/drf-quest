import { secoes, contarTotais, statusUnidade } from '../curriculum/index.js';

const ROTULO_STATUS = {
  concluida: 'Concluída',
  andamento: 'Em andamento',
  pendente: 'Não iniciada',
};

export default function Estatisticas({ progresso }) {
  const { unidades: totalUnidades, licoes: totalLicoes, exercicios: totalExercicios } = contarTotais();

  const licoesConcluidas = Object.keys(progresso.licoesConcluidas).length;
  const exerciciosConcluidos = Object.values(progresso.licoesConcluidas).reduce(
    (soma, l) => soma + l.total,
    0
  );

  let unidadesDominadas = 0;
  for (const secao of secoes) {
    for (const unidade of secao.unidades) {
      if (statusUnidade(unidade, progresso) === 'concluida') unidadesDominadas += 1;
    }
  }

  const cartoes = [
    { valor: progresso.xp, rotulo: 'XP acumulado' },
    { valor: `${licoesConcluidas}/${totalLicoes}`, rotulo: 'Lições concluídas' },
    { valor: `${exerciciosConcluidos}/${totalExercicios}`, rotulo: 'Exercícios concluídos' },
    { valor: `${unidadesDominadas}/${totalUnidades}`, rotulo: 'Unidades dominadas' },
  ];

  return (
    <div className="estatisticas">
      <div className="estatisticas__grid">
        {cartoes.map((c) => (
          <div key={c.rotulo} className="cartao-estatistica">
            <div className="cartao-estatistica__valor">{c.valor}</div>
            <div className="cartao-estatistica__rotulo">{c.rotulo}</div>
          </div>
        ))}
      </div>

      <h2 className="estatisticas__subtitulo">Progresso por unidade</h2>

      {secoes.map((secao) => {
        const concluidasNaSecao = secao.unidades.filter(
          (u) => statusUnidade(u, progresso) === 'concluida'
        ).length;

        return (
          <div key={secao.id} className="progresso-secao">
            <div className="progresso-secao__cabecalho">
              <span>
                Seção {secao.numero} · {secao.titulo}
              </span>
              <strong>
                {concluidasNaSecao}/{secao.unidades.length}
              </strong>
            </div>

            <ul className="progresso-unidade-lista">
              {secao.unidades.map((unidade) => {
                const status = statusUnidade(unidade, progresso);
                return (
                  <li key={unidade.id} className="progresso-unidade">
                    <span className="progresso-unidade__titulo">
                      Unidade {unidade.numero}: {unidade.titulo}
                    </span>
                    <span className={`progresso-unidade__status progresso-unidade__status--${status}`}>
                      {ROTULO_STATUS[status]}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
