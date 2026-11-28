import { useState } from 'react';
import { Check, X } from 'lucide-react';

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

export default function CompletarLacuna({ exercicio, onResponder }) {
  const [valor, setValor] = useState('');
  const [respondido, setRespondido] = useState(false);
  const [correto, setCorreto] = useState(false);
  const [mostrarDica, setMostrarDica] = useState(false);

  function confirmar() {
    if (respondido || !valor.trim()) return;
    const acertou = normalizar(valor) === normalizar(exercicio.respostaCorreta);
    setCorreto(acertou);
    setRespondido(true);
    onResponder({ correto: acertou });
  }

  return (
    <div className="exercicio">
      <p className="exercicio__enunciado">{exercicio.enunciado}</p>

      <div className="lacuna">
        <span>{exercicio.textoAntes}</span>
        <input
          type="text"
          className={`lacuna__input ${respondido ? (correto ? 'lacuna__input--correto' : 'lacuna__input--errado') : ''}`}
          value={respondido ? exercicio.respostaCorreta : valor}
          onChange={(e) => setValor(e.target.value)}
          disabled={respondido}
          onKeyDown={(e) => e.key === 'Enter' && confirmar()}
          autoCapitalize="off"
          autoCorrect="off"
        />
        <span>{exercicio.textoDepois}</span>
      </div>

      {!respondido && exercicio.dica && (
        <button className="botao-texto" onClick={() => setMostrarDica(!mostrarDica)}>
          {mostrarDica ? exercicio.dica : 'Mostrar dica'}
        </button>
      )}

      {!respondido && (
        <button className="botao botao--primario" disabled={!valor.trim()} onClick={confirmar}>
          Verificar
        </button>
      )}

      {respondido && (
        <div className={`feedback ${correto ? 'feedback--correto' : 'feedback--errado'}`}>
          <div className="feedback__titulo">
            {correto ? <Check size={18} /> : <X size={18} />}
            <strong>{correto ? 'Correto!' : 'Quase lá.'}</strong>
          </div>
          <p>{exercicio.explicacao}</p>
          {!correto && (
            <p>
              Resposta esperada: <code>{exercicio.respostaCorreta}</code>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
