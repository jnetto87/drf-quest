import { useState } from 'react';
import { Check, X, RotateCcw } from 'lucide-react';

// Normaliza pra aceitar variações razoáveis: maiúsculas/minúsculas, espaços extras,
// aspas simples/duplas e ponto e vírgula no final não devem reprovar uma resposta certa.
function normalizar(texto) {
  return texto
    .trim()
    .toLowerCase()
    .replace(/['"]/g, '')
    .replace(/;$/, '')
    .replace(/\s+/g, ' ');
}

// Mesmo retry dos outros tipos: errar não encerra nem revela a resposta.
// onResponder recebe { correto, tentativa, final }.
export default function CompletarLacuna({ exercicio, onResponder }) {
  const [valor, setValor] = useState('');
  const [tentativa, setTentativa] = useState(1);
  const [estado, setEstado] = useState('respondendo'); // 'respondendo' | 'errado' | 'final'
  const [corretoFinal, setCorretoFinal] = useState(false);
  const [mostrarDica, setMostrarDica] = useState(false);

  function confirmar() {
    if (estado !== 'respondendo' || !valor.trim()) return;
    const acertou = normalizar(valor) === normalizar(exercicio.respostaCorreta);
    if (acertou) {
      setCorretoFinal(true);
      setEstado('final');
      onResponder({ correto: true, tentativa, final: true });
    } else {
      setEstado('errado');
      onResponder({ correto: false, tentativa, final: false });
    }
  }

  function tentarDeNovo() {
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

      <div className="lacuna">
        <span>{exercicio.textoAntes}</span>
        <input
          type="text"
          className={`lacuna__input ${final ? (corretoFinal ? 'lacuna__input--correto' : 'lacuna__input--errado') : estado === 'errado' ? 'lacuna__input--errado' : ''}`}
          value={final ? exercicio.respostaCorreta : valor}
          onChange={(e) => setValor(e.target.value)}
          disabled={estado !== 'respondendo'}
          onKeyDown={(e) => e.key === 'Enter' && confirmar()}
          autoCapitalize="off"
          autoCorrect="off"
        />
        <span>{exercicio.textoDepois}</span>
      </div>

      {estado !== 'final' && exercicio.dica && (
        <button className="botao-texto" onClick={() => setMostrarDica(!mostrarDica)}>
          {mostrarDica ? exercicio.dica : 'Mostrar dica'}
        </button>
      )}

      {estado === 'respondendo' && (
        <button className="botao botao--primario" disabled={!valor.trim()} onClick={confirmar}>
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
            <p>Confere a grafia e tenta outra vez{exercicio.dica ? ' — a dica pode ajudar' : ''}.</p>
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
          {!corretoFinal && (
            <p>
              Resposta esperada: <code>{exercicio.respostaCorreta}</code>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
