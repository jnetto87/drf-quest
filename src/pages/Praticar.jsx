import { useMemo, useState } from 'react';
import { secoes } from '../curriculum/index.js';
import MultiplaEscolha from '../exercises/MultiplaEscolha.jsx';
import VerdadeiroFalso from '../exercises/VerdadeiroFalso.jsx';
import CompletarLacuna from '../exercises/CompletarLacuna.jsx';
import EscreverCodigo from '../exercises/EscreverCodigo.jsx';
import { registrarRespostaExercicio } from '../progress/store.js';

const COMPONENTE_POR_TIPO = {
  multipla_escolha: MultiplaEscolha,
  verdadeiro_falso: VerdadeiroFalso,
  completar_lacuna: CompletarLacuna,
  escrever_codigo: EscreverCodigo,
};

// Monta a lista de exercícios disponíveis: só de lições já concluídas pelo menos uma vez
// (não faz sentido "praticar" algo que ele nunca estudou).
function exerciciosDisponiveis(progresso) {
  const lista = [];
  for (const secao of secoes) {
    for (const unidade of secao.unidades) {
      for (const licao of unidade.licoes) {
        if (!progresso.licoesConcluidas[licao.id]) continue;
        for (const exercicio of licao.exercicios) {
          lista.push({ ...exercicio, unidadeTitulo: unidade.titulo, licaoTitulo: licao.titulo });
        }
      }
    }
  }
  return lista;
}

export default function Praticar({ progresso, onProgressoAtualizado }) {
  const [priorizarErros, setPriorizarErros] = useState(false);
  const [exercicioAtivo, setExercicioAtivo] = useState(null);
  const [concluidoAgora, setConcluidoAgora] = useState(null);

  const disponiveis = useMemo(() => exerciciosDisponiveis(progresso), [progresso]);

  const lista = useMemo(() => {
    if (!priorizarErros) return disponiveis;
    return [...disponiveis].sort((a, b) => {
      const errosA = progresso.exerciciosErrados[a.id] || 0;
      const errosB = progresso.exerciciosErrados[b.id] || 0;
      return errosB - errosA;
    });
  }, [disponiveis, priorizarErros, progresso.exerciciosErrados]);

  if (disponiveis.length === 0) {
    return (
      <div className="praticar praticar--vazio">
        <p>Ainda não tem exercícios liberados aqui — conclua pelo menos uma lição em Aprender primeiro.</p>
      </div>
    );
  }

  if (exercicioAtivo) {
    const Componente = COMPONENTE_POR_TIPO[exercicioAtivo.tipo];
    return (
      <div className="praticar praticar--em-exercicio">
        <button className="botao-texto" onClick={() => setExercicioAtivo(null)}>
          ← Voltar pra lista
        </button>
        <p className="praticar__contexto">
          {exercicioAtivo.unidadeTitulo} · {exercicioAtivo.licaoTitulo}
        </p>
        <Componente
          key={exercicioAtivo.id}
          exercicio={exercicioAtivo}
          onResponder={async ({ correto, tentativa, final }) => {
            // Retry: erro só registra na 1ª tentativa; acerto no retry vale metade do XP.
            if (tentativa === 1) {
              await registrarRespostaExercicio({ exercicioId: exercicioAtivo.id, correto });
            } else if (correto) {
              await registrarRespostaExercicio({
                exercicioId: exercicioAtivo.id,
                correto: true,
                xpPorAcerto: 5,
                apenasXp: true,
              });
            }
            if (final) setConcluidoAgora(true);
            onProgressoAtualizado();
          }}
        />
        {concluidoAgora && (
          <button
            className="botao botao--primario"
            onClick={() => {
              setConcluidoAgora(null);
              setExercicioAtivo(null);
            }}
          >
            Próximo exercício
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="praticar">
      <label className="praticar__filtro">
        <input type="checkbox" checked={priorizarErros} onChange={(e) => setPriorizarErros(e.target.checked)} />
        Priorizar o que eu mais errei
      </label>

      <ul className="praticar__lista">
        {lista.map((ex) => {
          const erros = progresso.exerciciosErrados[ex.id] || 0;
          return (
            <li key={ex.id}>
              <button className="praticar__item" onClick={() => setExercicioAtivo(ex)}>
                <div>
                  <strong>{ex.licaoTitulo}</strong>
                  <p>{ex.enunciado}</p>
                </div>
                {erros > 0 && <span className="pill pill--alerta">{erros}x errado</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
