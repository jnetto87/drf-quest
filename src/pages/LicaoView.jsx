import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import MultiplaEscolha from '../exercises/MultiplaEscolha.jsx';
import VerdadeiroFalso from '../exercises/VerdadeiroFalso.jsx';
import CompletarLacuna from '../exercises/CompletarLacuna.jsx';
import { registrarRespostaExercicio, registrarLicaoConcluida } from '../progress/store.js';

const COMPONENTE_POR_TIPO = {
  multipla_escolha: MultiplaEscolha,
  verdadeiro_falso: VerdadeiroFalso,
  completar_lacuna: CompletarLacuna,
};

// Etapas: primeiro o conteúdo (introdução/explicação/exemplo) em uma única tela de leitura,
// depois cada exercício um de cada vez.
export default function LicaoView({ licao, onSair, onConcluida }) {
  const [etapa, setEtapa] = useState(0); // 0 = conteúdo, 1..N = exercícios
  const [respostas, setRespostas] = useState([]); // [{ exercicioId, correto }]

  const totalEtapas = 1 + licao.exercicios.length;
  const exercicioAtual = etapa >= 1 ? licao.exercicios[etapa - 1] : null;
  const ComponenteExercicio = exercicioAtual ? COMPONENTE_POR_TIPO[exercicioAtual.tipo] : null;

  async function avancar() {
    if (etapa < totalEtapas - 1) {
      setEtapa(etapa + 1);
      return;
    }
    // concluiu a última etapa
    const acertos = respostas.filter((r) => r.correto).length;
    await registrarLicaoConcluida({ licaoId: licao.id, acertos, total: licao.exercicios.length });
    onConcluida({ acertos, total: licao.exercicios.length });
  }

  async function responderExercicio({ correto }) {
    await registrarRespostaExercicio({ exercicioId: exercicioAtual.id, correto });
    setRespostas((prev) => [...prev, { exercicioId: exercicioAtual.id, correto }]);
  }

  const jaRespondeuEtapaAtual = exercicioAtual
    ? respostas.some((r) => r.exercicioId === exercicioAtual.id)
    : false;

  return (
    <div className="licao">
      <header className="licao__header">
        <button className="icone-botao" onClick={onSair} aria-label="Sair da lição">
          <ArrowLeft size={22} />
        </button>
        <div className="barra-progresso">
          <div
            className="barra-progresso__preenchida"
            style={{ width: `${((etapa + 1) / totalEtapas) * 100}%` }}
          />
        </div>
        <span className="licao__passo-contador">
          {etapa + 1}/{totalEtapas}
        </span>
      </header>

      <main className="licao__conteudo">
        {etapa === 0 && (
          <div className="conteudo-licao" key="conteudo">
            <h2>{licao.titulo}</h2>
            {licao.conteudo.map((bloco, i) =>
              bloco.tipo === 'texto' ? (
                <p key={i}>{bloco.texto}</p>
              ) : (
                <pre key={i} className="bloco-codigo">
                  <code>{bloco.codigo}</code>
                </pre>
              )
            )}
          </div>
        )}

        {exercicioAtual && ComponenteExercicio && (
          <ComponenteExercicio
            key={exercicioAtual.id}
            exercicio={exercicioAtual}
            onResponder={responderExercicio}
          />
        )}
      </main>

      <footer className="licao__rodape">
        <button
          className="botao botao--primario botao--grande"
          disabled={etapa >= 1 && !jaRespondeuEtapaAtual}
          onClick={avancar}
        >
          {etapa === totalEtapas - 1 ? 'Concluir lição' : 'Continuar'}
          <ArrowRight size={18} />
        </button>
      </footer>
    </div>
  );
}
