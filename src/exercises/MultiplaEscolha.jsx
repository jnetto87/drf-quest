import { useState } from 'react';
import { Check, X, RotateCcw } from 'lucide-react';

// Retry ao errar: errar não encerra o exercício. A resposta certa só é
// revelada quando acerta ou desiste. onResponder recebe { correto,
// tentativa, final } — quem registra XP/progresso decide o valor de cada
// tentativa (1ª vale cheia, retry vale metade; ver LicaoView/Praticar).
export default function MultiplaEscolha({ exercicio, onResponder }) {
  const [selecionada, setSelecionada] = useState(null);
  const [tentativa, setTentativa] = useState(1);
  const [estado, setEstado] = useState('respondendo'); // 'respondendo' | 'errado' | 'final'
  const [corretoFinal, setCorretoFinal] = useState(false);

  function confirmar() {
    if (!selecionada || estado !== 'respondendo') return;
    const correto = selecionada === exercicio.correta;
    if (correto) {
      setCorretoFinal(true);
      setEstado('final');
      onResponder({ correto: true, tentativa, final: true });
    } else {
      setEstado('errado');
      onResponder({ correto: false, tentativa, final: false });
    }
  }

  function tentarDeNovo() {
    setSelecionada(null);
    setTentativa((t) => t + 1);
    setEstado('respondendo');
  }

  function desistir() {
    setCorretoFinal(false);
    setEstado('final');
    onResponder({ correto: false, tentativa, final: true });
  }

  const final = estado === 'final';

  return (
    <div className="exercicio">
      <p className="exercicio__enunciado">{exercicio.enunciado}</p>

      <div className="exercicio__opcoes">
        {exercicio.opcoes.map((opcao) => {
          const isSelecionada = selecionada === opcao.id;
          const isCorreta = opcao.id === exercicio.correta;
          let classe = 'opcao';
          if (isSelecionada) classe += ' opcao--selecionada';
          if (final && isCorreta) classe += ' opcao--correta';
          if (estado !== 'respondendo' && isSelecionada && !isCorreta) classe += ' opcao--errada';

          return (
            <button
              key={opcao.id}
              className={classe}
              onClick={() => estado === 'respondendo' && setSelecionada(opcao.id)}
              disabled={estado !== 'respondendo'}
            >
              {opcao.texto}
              {final && isCorreta && <Check size={18} />}
              {estado !== 'respondendo' && isSelecionada && !isCorreta && <X size={18} />}
            </button>
          );
        })}
      </div>

      {estado === 'respondendo' && (
        <button className="botao botao--primario" disabled={!selecionada} onClick={confirmar}>
          Verificar
        </button>
      )}

      {estado === 'errado' && (
        <>
          <div className="feedback feedback--errado">
            <div className="feedback__titulo">
              <X size={18} />
              <strong>Quase lá — tenta de novo.</strong>
            </div>
            <p>Errar faz parte. Relê o enunciado e escolhe outra alternativa.</p>
          </div>
          <button className="botao botao--primario" onClick={tentarDeNovo}>
            <RotateCcw size={16} /> Tentar de novo
          </button>
          <button className="botao-texto" onClick={desistir}>
            Desistir e ver a resposta
          </button>
        </>
      )}

      {final && (
        <div className={`feedback ${corretoFinal ? 'feedback--correto' : 'feedback--errado'}`}>
          <div className="feedback__titulo">
            {corretoFinal ? <Check size={18} /> : <X size={18} />}
            <strong>{corretoFinal ? 'Correto!' : 'Quase lá.'}</strong>
          </div>
          <p>{exercicio.explicacao}</p>
        </div>
      )}
    </div>
  );
}
