import { useState } from 'react';
import { Check, X, RotateCcw } from 'lucide-react';

// Mesmo retry da múltipla escolha: errar não encerra. Como só há duas
// opções, a segunda tentativa é a outra — o valor está em reler a
// explicação no fim. onResponder recebe { correto, tentativa, final }.
export default function VerdadeiroFalso({ exercicio, onResponder }) {
  const [escolha, setEscolha] = useState(null);
  const [tentativa, setTentativa] = useState(1);
  const [estado, setEstado] = useState('respondendo'); // 'respondendo' | 'errado' | 'final'
  const [corretoFinal, setCorretoFinal] = useState(false);

  function responder(valor) {
    if (estado !== 'respondendo') return;
    setEscolha(valor);
    const correto = valor === exercicio.correta;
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
    setEscolha(null);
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

      <div className="exercicio__opcoes exercicio__opcoes--duas-colunas">
        {[true, false].map((valor) => (
          <button
            key={String(valor)}
            className={`opcao ${final && exercicio.correta === valor ? 'opcao--correta' : ''} ${
              estado !== 'respondendo' && escolha === valor && exercicio.correta !== valor ? 'opcao--errada' : ''
            }`}
            disabled={estado !== 'respondendo'}
            onClick={() => responder(valor)}
          >
            {valor ? 'Verdadeiro' : 'Falso'}
          </button>
        ))}
      </div>

      {estado === 'errado' && (
        <>
          <div className="feedback feedback--errado">
            <div className="feedback__titulo">
              <X size={18} />
              <strong>Quase lá — tenta de novo.</strong>
            </div>
            <p>Relê a afirmação com calma antes de responder outra vez.</p>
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
