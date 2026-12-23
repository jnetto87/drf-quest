import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, PartyPopper } from 'lucide-react';
import MultiplaEscolha from '../exercises/MultiplaEscolha.jsx';
import VerdadeiroFalso from '../exercises/VerdadeiroFalso.jsx';
import CompletarLacuna from '../exercises/CompletarLacuna.jsx';
import EscreverCodigo from '../exercises/EscreverCodigo.jsx';
import { registrarRespostaExercicio, registrarLicaoConcluida } from '../progress/store.js';

const COMPONENTE_POR_TIPO = {
  multipla_escolha: MultiplaEscolha,
  verdadeiro_falso: VerdadeiroFalso,
  completar_lacuna: CompletarLacuna,
  escrever_codigo: EscreverCodigo,
};

// Etapas: conteúdo, depois cada exercício, e por fim a tela de conclusão.
// XP: acerto de primeira vale 10, acerto no retry vale 5, desistir vale 0.
// O erro só é registrado na 1ª tentativa (alimenta o "refazer o que errei").
export default function LicaoView({ secao, unidade, licao, onSair, onConcluida, onProximaLicao }) {
  const [etapa, setEtapa] = useState(0); // 0 = conteúdo, 1..N = exercícios, N+1 = conclusão
  const [respostas, setRespostas] = useState([]); // [{ exercicioId, correto, xp }] — só resultado final
  const [conclusaoRegistrada, setConclusaoRegistrada] = useState(false);

  const totalExercicios = licao.exercicios.length;
  const totalEtapas = 1 + totalExercicios;
  const naConclusao = etapa > totalExercicios;
  const exercicioAtual = etapa >= 1 && !naConclusao ? licao.exercicios[etapa - 1] : null;
  const ComponenteExercicio = exercicioAtual ? COMPONENTE_POR_TIPO[exercicioAtual.tipo] : null;
  const numeroLicao = unidade ? unidade.licoes.findIndex((l) => l.id === licao.id) + 1 : null;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [etapa, licao.id]);

  const acertos = respostas.filter((r) => r.correto).length;
  const xpGanho = respostas.reduce((soma, r) => soma + r.xp, 0);

  async function avancar() {
    if (etapa < totalEtapas - 1) {
      setEtapa(etapa + 1);
      return;
    }
    // saiu do último exercício: registra a conclusão e mostra a tela final
    if (!conclusaoRegistrada) {
      await registrarLicaoConcluida({ licaoId: licao.id, acertos, total: totalExercicios });
      setConclusaoRegistrada(true);
      onConcluida({ acertos, total: totalExercicios });
    }
    setEtapa(totalEtapas);
  }

  async function responderExercicio({ correto, tentativa, final }) {
    if (tentativa === 1) {
      await registrarRespostaExercicio({ exercicioId: exercicioAtual.id, correto });
    } else if (correto) {
      await registrarRespostaExercicio({
        exercicioId: exercicioAtual.id,
        correto: true,
        xpPorAcerto: 5,
        apenasXp: true,
      });
    }
    if (final) {
      const xp = correto ? (tentativa === 1 ? 10 : 5) : 0;
      setRespostas((prev) => [...prev, { exercicioId: exercicioAtual.id, correto, xp }]);
    }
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
            style={{ width: `${naConclusao ? 100 : ((etapa + 1) / totalEtapas) * 100}%` }}
          />
        </div>
        <span className="licao__passo-contador">
          {naConclusao ? totalEtapas : etapa + 1}/{totalEtapas}
        </span>
      </header>

      <main className="licao__conteudo">
        {etapa === 0 && (
          <div className="conteudo-licao" key="conteudo">
            {secao && unidade && (
              <div className="licao__trilha">
                Seção {secao.numero} › Unidade {unidade.numero} · {unidade.titulo} › Lição {numeroLicao} de{' '}
                {unidade.licoes.length}
              </div>
            )}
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

        {naConclusao && (
          <div className="licao-conclusao">
            <PartyPopper size={48} />
            <h2>Lição concluída!</h2>
            <p>
              Você acertou {acertos} de {totalExercicios} exercícios em "{licao.titulo}" e ganhou +{xpGanho} XP.
            </p>
            {onProximaLicao ? (
              <>
                <button className="botao botao--primario botao--grande" onClick={onProximaLicao}>
                  Próxima lição <ArrowRight size={18} />
                </button>
                <button className="botao-texto licao-conclusao__voltar" onClick={onSair}>
                  Voltar pra trilha
                </button>
              </>
            ) : (
              <button className="botao botao--primario botao--grande" onClick={onSair}>
                Voltar pra trilha
              </button>
            )}
          </div>
        )}
      </main>

      {!naConclusao && (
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
      )}
    </div>
  );
}
