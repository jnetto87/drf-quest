import { Lock, Check, BookOpen } from 'lucide-react';
import { secoes, flattenLicoes } from '../curriculum/index.js';

// Desbloqueio sequencial: a lição N só libera quando a lição N-1 (mesmo que de outra
// unidade, ou de outra seção) está concluída. A primeira lição do app sempre está disponível.
export default function Aprender({ progresso, onAbrirLicao }) {
  const flat = flattenLicoes();

  function estaDesbloqueada(licaoId) {
    const pos = flat.findIndex((item) => item.licao.id === licaoId);
    if (pos <= 0) return true;
    const anterior = flat[pos - 1];
    return Boolean(progresso.licoesConcluidas[anterior.licao.id]);
  }

  return (
    <div className="aprender">
      {secoes.map((secao) => (
        <div key={secao.id} className="secao">
          <div className="secao__cabecalho">
            <span className="secao__numero">Seção {secao.numero}</span>
            <h1>{secao.titulo}</h1>
            {secao.descricao && <p>{secao.descricao}</p>}
          </div>

          {secao.unidades.map((unidade) => (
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
      ))}
    </div>
  );
}
