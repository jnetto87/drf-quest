import { useState } from 'react';
import { Check, X } from 'lucide-react';

export default function MultiplaEscolha({ exercicio, onResponder }) {
  const [selecionada, setSelecionada] = useState(null);
  const [respondido, setRespondido] = useState(false);

  function escolher(opcaoId) {
    if (respondido) return;
    setSelecionada(opcaoId);
  }

  function confirmar() {
    if (!selecionada || respondido) return;
    const correto = selecionada === exercicio.correta;
    setRespondido(true);
    onResponder({ correto });
  }

  return (
    <div className="exercicio">
      <p className="exercicio__enunciado">{exercicio.enunciado}</p>

      <div className="exercicio__opcoes">
        {exercicio.opcoes.map((opcao) => {
          const isSelecionada = selecionada === opcao.id;
          const isCorreta = opcao.id === exercicio.correta;
          let classe = 'opcao';
          if (isSelecionada) classe += ' opcao--selecionada';
          if (respondido && isCorreta) classe += ' opcao--correta';
          if (respondido && isSelecionada && !isCorreta) classe += ' opcao--errada';

          return (
            <button key={opcao.id} className={classe} onClick={() => escolher(opcao.id)} disabled={respondido}>
              {opcao.texto}
              {respondido && isCorreta && <Check size={18} />}
              {respondido && isSelecionada && !isCorreta && <X size={18} />}
            </button>
          );
        })}
      </div>

      {!respondido && (
        <button className="botao botao--primario" disabled={!selecionada} onClick={confirmar}>
          Verificar
        </button>
      )}

      {respondido && (
        <div className={`feedback ${selecionada === exercicio.correta ? 'feedback--correto' : 'feedback--errado'}`}>
          <div className="feedback__titulo">
            {selecionada === exercicio.correta ? <Check size={18} /> : <X size={18} />}
            <strong>{selecionada === exercicio.correta ? 'Correto!' : 'Quase lá.'}</strong>
          </div>
          <p>{exercicio.explicacao}</p>
        </div>
      )}
    </div>
  );
}
