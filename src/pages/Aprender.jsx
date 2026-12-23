import { Lock, Check, BookOpen, X } from 'lucide-react';
import { secoes, flattenLicoes } from '../curriculum/index.js';

// Desbloqueio sequencial: a lição N só libera quando a lição N-1 (mesmo que de outra
// unidade, ou de outra seção) está concluída. A primeira lição do app sempre está disponível.
// A tela mostra só a seção atual; o leque de seções abre pelo ícone do topo (igual ao PSQL Quest).
export default function Aprender({ progresso, onAbrirLicao, secaoId, seletorAberto, onFecharSeletor, onEscolherSecao }) {
  const flat = flattenLicoes();

  function estaDesbloqueada(licaoId) {
    const pos = flat.findIndex((item) => item.licao.id === licaoId);
    if (pos <= 0) return true;
    const anterior = flat[pos - 1];
    return Boolean(progresso.licoesConcluidas[anterior.licao.id]);
  }

  function progressoSecao(secao) {
    const total = secao.unidades.length;
    const feitas = secao.unidades.filter((u) =>
      u.licoes.every((l) => progresso.licoesConcluidas[l.id])
    ).length;
    return { feitas, total };
  }

  const secaoAtual =
    secoes.find((s) => s.id === secaoId) ||
    secoes.find((s) => progressoSecao(s).feitas < s.unidades.length) ||
    secoes[secoes.length - 1];

  return (
    <div
      className="aprender"
      style={{ '--secao-cor': `var(--secao-${secaoAtual.numero}, var(--color-primary))` }}
    >
      <div className="secao">
        <div className="secao__cabecalho">
          <span className="secao__numero">Seção {secaoAtual.numero}</span>
          <h1>{secaoAtual.titulo}</h1>
          {secaoAtual.descricao && <p>{secaoAtual.descricao}</p>}
        </div>

        {secaoAtual.unidades.map((unidade) => (
          <section key={unidade.id} className="unidade">
            <div className="unidade__cabecalho">
              <span className="unidade__numero">Unidade {unidade.numero}</span>
              <h2>{unidade.titulo}</h2>
              <p>{unidade.descricao}</p>
              <span className="unidade__progresso">
                {unidade.licoes.filter((l) => progresso.licoesConcluidas[l.id]).length}/{unidade.licoes.length}{' '}
                lições concluídas
              </span>
            </div>

            <div className="trilha">
              {unidade.licoes.map((licao) => {
                const concluida = Boolean(progresso.licoesConcluidas[licao.id]);
                const bloqueada = !concluida && !estaDesbloqueada(licao.id);

                let classe = 'no-trilha';
                if (concluida) classe += ' no-trilha--concluida';
                else if (bloqueada) classe += ' no-trilha--bloqueada';
                else classe += ' no-trilha--disponivel';

                return (
                  <button
                    key={licao.id}
                    className={classe}
                    disabled={bloqueada}
                    onClick={() => onAbrirLicao(licao)}
                  >
                    <span className="no-trilha__icone">
                      {concluida ? <Check size={20} /> : bloqueada ? <Lock size={18} /> : <BookOpen size={18} />}
                    </span>
                    <span className="no-trilha__titulo">{licao.titulo}</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {seletorAberto && (
        <div className="modal-overlay" onClick={onFecharSeletor}>
          <div className="modal-cartao" style={{ textAlign: 'left' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-cartao__fechar" onClick={onFecharSeletor} aria-label="Fechar">
              <X size={18} />
            </button>
            <h3>Seções</h3>
            <div className="seletor-secoes">
              {secoes.map((secao) => {
                const { feitas, total } = progressoSecao(secao);
                return (
                  <button
                    key={secao.id}
                    className={`seletor-secao ${secao.id === secaoAtual.id ? 'seletor-secao--atual' : ''}`}
                    style={{ '--secao-cor': `var(--secao-${secao.numero}, var(--color-primary))` }}
                    onClick={() => {
                      onEscolherSecao(secao.id);
                      onFecharSeletor();
                      window.scrollTo({ top: 0 });
                    }}
                  >
                    <span className="seletor-secao__numero">Seção {secao.numero}</span>
                    <h4>{secao.titulo}</h4>
                    {secao.descricao && <p>{secao.descricao}</p>}
                    <span className="seletor-secao__progresso">
                      {feitas}/{total} unidades
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
