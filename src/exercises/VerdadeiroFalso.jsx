import { useState } from 'react';
import { Check, X } from 'lucide-react';

export default function VerdadeiroFalso({ exercicio, onResponder }) {
  const [escolha, setEscolha] = useState(null);
  const [respondido, setRespondido] = useState(false);

  function responder(valor) {
    if (respondido) return;
    setEscolha(valor);
    setRespondido(true);
    onResponder({ correto: valor === exercicio.correta });
  }

  return (
    <div className="exercicio">
      <p className="exercicio__enunciado">{exercicio.enunciado}</p>

      <div className="exercicio__opcoes exercicio__opcoes--duas-colunas">
        <button
          className={`opcao ${respondido && exercicio.correta === true ? 'opcao--correta' : ''} ${
            respondido && escolha === true && exercicio.correta !== true ? 'opcao--errada' : ''
          }`}
          disabled={respondido}
          onClick={() => responder(true)}
        >
          Verdadeiro
        </button>
        <button
          className={`opcao ${respondido && exercicio.correta === false ? 'opcao--correta' : ''} ${
            respondido && escolha === false && exercicio.correta !== false ? 'opcao--errada' : ''
          }`}
          disabled={respondido}
          onClick={() => responder(false)}
        >
          Falso
        </button>
      </div>

      {respondido && (
        <div className={`feedback ${escolha === exercicio.correta ? 'feedback--correto' : 'feedback--errado'}`}>
          <div className="feedback__titulo">
            {escolha === exercicio.correta ? <Check size={18} /> : <X size={18} />}
            <strong>{escolha === exercicio.correta ? 'Correto!' : 'Quase lá.'}</strong>
          </div>
          <p>{exercicio.explicacao}</p>
        </div>
      )}
    </div>
  );
}
