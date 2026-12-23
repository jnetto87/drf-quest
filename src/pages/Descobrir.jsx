import { useState } from 'react';
import { Lock, Check, BookOpen, Compass, ArrowLeft, ChevronRight } from 'lucide-react';
import { secoes } from '../curriculum/index.js';
import { minicursos, flattenDescobrir } from '../curriculum/descobrir/index.js';

// Hub de minicursos, igual ao Descobrir do PostgreSQL Quest: a aba mostra
// os cursos; apertando num curso, abrem as unidades e lições dele.
export default function Descobrir({ progresso, onAbrirLicao }) {
  const flat = flattenDescobrir();
  const [cursoAbertoId, setCursoAbertoId] = useState(null);

  function secaoConcluida(numero) {
    const secao = secoes.find((s) => s.numero === numero);
    if (!secao) return false;
    return secao.unidades.every((u) =>
      u.licoes.every((l) => progresso.licoesConcluidas[l.id])
    );
  }

  function estaDesbloqueada(licaoId) {
    const pos = flat.findIndex((item) => item.licao.id === licaoId);
    if (pos <= 0) return true;
    const anterior = flat[pos - 1];
    if (anterior.minicurso.id !== flat[pos].minicurso.id) return true;
    return Boolean(progresso.licoesConcluidas[anterior.licao.id]);
  }

  function progressoCurso(minicurso) {
    const total = minicurso.unidades.length;
    const feitas = minicurso.unidades.filter((u) =>
      u.licoes.every((l) => progresso.licoesConcluidas[l.id])
    ).length;
    return { feitas, total };
  }

  const cursoAberto = minicursos.find((m) => m.id === cursoAbertoId);

  if (cursoAberto) {
    const liberado = secaoConcluida(cursoAberto.preRequisitoSecao);
    return (
      <div className="descobrir" style={{ '--secao-cor': cursoAberto.cor }}>
        <button className="botao-texto" onClick={() => setCursoAbertoId(null)}>
          <ArrowLeft size={16} /> Voltar aos minicursos
        </button>
        <div className="secao__cabecalho">
          <span className="secao__numero">
            {liberado ? 'Minicurso' : `Desbloqueia após a Seção ${cursoAberto.preRequisitoSecao}`}
          </span>
          <h1>{cursoAberto.titulo}</h1>
          <p>{cursoAberto.descricao}</p>
        </div>

        {cursoAberto.unidades.map((unidade) => (
          <section key={unidade.id} className="unidade">
            <div className="unidade__cabecalho">
              <span className="unidade__numero">Unidade {unidade.numero}</span>
              <h2>{unidade.titulo}</h2>
              <p>{unidade.descricao}</p>
              <span className="unidade__progresso">
                {unidade.licoes.filter((l) => progresso.licoesConcluidas[l.id]).length}/
                {unidade.licoes.length} lições concluídas
              </span>
            </div>

            <div className="trilha">
              {unidade.licoes.map((licao) => {
                const concluida = Boolean(progresso.licoesConcluidas[licao.id]);
                const bloqueada = !liberado || (!concluida && !estaDesbloqueada(licao.id));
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

  return (
    <div className="descobrir">
      <div className="secao__cabecalho">
        <span className="secao__numero">
          <Compass size={14} /> Descobrir
        </span>
        <h1>Minicursos</h1>
        <p>Trilhas paralelas pra assuntos que merecem caminho próprio.</p>
      </div>

      <div className="seletor-secoes">
        {minicursos.map((minicurso) => {
          const liberado = secaoConcluida(minicurso.preRequisitoSecao);
          const { feitas, total } = progressoCurso(minicurso);
          return (
            <button
              key={minicurso.id}
              className="seletor-secao"
              style={{ '--secao-cor': minicurso.cor }}
              onClick={() => setCursoAbertoId(minicurso.id)}
            >
              <span className="seletor-secao__numero">
                {liberado ? 'Minicurso' : `Desbloqueia após a Seção ${minicurso.preRequisitoSecao}`}
              </span>
              <h4>{minicurso.titulo}</h4>
              <p>{minicurso.descricao}</p>
              <span className="seletor-secao__progresso">
                {feitas}/{total} unidades <ChevronRight size={14} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
