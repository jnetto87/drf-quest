import { Lock, Check, BookOpen } from 'lucide-react';
import { unidades } from '../curriculum/unidade1.js';

// Regra de desbloqueio simples pra v1: a lição N só libera quando a lição N-1 está concluída.
// A primeira lição de cada unidade sempre está disponível.
export default function Aprender({ progresso, onAbrirLicao }) {
  return (
    <div className="aprender">
      {unidades.map((unidade) => (
        <section key={unidade.id} className="unidade">
          <div className="unidade__cabecalho">
            <span className="unidade__numero">Unidade {unidade.numero}</span>
            <h2>{unidade.titulo}</h2>
            <p>{unidade.descricao}</p>
          </div>

          <div className="trilha">
            {unidade.licoes.map((licao, index) => {
              const concluida = Boolean(progresso.licoesConcluidas[licao.id]);
              const anteriorConcluida =
                index === 0 || Boolean(progresso.licoesConcluidas[unidade.licoes[index - 1].id]);
              const bloqueada = !anteriorConcluida && !concluida;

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
  );
}
