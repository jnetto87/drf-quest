import { useState } from 'react';
import { Check, X, RotateCcw } from 'lucide-react';

// Exercício de escrever código: o aluno produz o trecho, não só reconhece.
// Correção por verificações (padrões que o código precisa conter), com
// feedback do que faltou — mesmo retry/XP dos outros tipos.
// Formato: { enunciado, codigoInicial, verificacoes: [{ padrao, mensagem }],
//            solucao, dica, explicacao }
export default function EscreverCodigo({ exercicio, onResponder }) {
  const [codigo, setCodigo] = useState(exercicio.codigoInicial || '');
  const [tentativa, setTentativa] = useState(1);
  const [estado, setEstado] = useState('respondendo');
  const [corretoFinal, setCorretoFinal] = useState(false);
  const [faltando, setFaltando] = useState([]);
  const [mostrarDica, setMostrarDica] = useState(false);

  function confirmar() {
    if (estado !== 'respondendo' || !codigo.trim()) return;
    const falhas = (exercicio.verificacoes || []).filter(
      (v) => !new RegExp(v.padrao).test(codigo)
    );
    if (falhas.length === 0) {
      setCorretoFinal(true);
      setEstado('final');
      onResponder({ correto: true, tentativa, final: true });
    } else {
      setFaltando(falhas);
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

      <textarea
        className="escrever-codigo__editor"
        value={final && !corretoFinal ? exercicio.solucao : codigo}
        onChange={(e) => setCodigo(e.target.value)}
        disabled={estado !== 'respondendo'}
        rows={Math.max(5, (exercicio.solucao || '').split('\n').length + 1)}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label="Escreva seu código"
      />

      {estado !== 'final' && exercicio.dica && (
        <button className="botao-texto" onClick={() => setMostrarDica(!mostrarDica)}>
          {mostrarDica ? exercicio.dica : 'Mostrar dica'}
        </button>
      )}

      {estado === 'respondendo' && (
        <button className="botao botao--primario" disabled={!codigo.trim()} onClick={confirmar}>
          Verificar
        </button>
      )}

      {estado === 'errado' && (
        <>
          <div className="feedback feedback--errado">
            <div className="feedback__titulo">
              <X size={18} />
              <strong>Quase lá — faltou algo:</strong>
            </div>
            <ul className="escrever-codigo__faltando">
              {faltando.map((v) => (
                <li key={v.padrao}>{v.mensagem}</li>
              ))}
            </ul>
          </div>
          <button className="botao botao--primario" onClick={tentarDeNovo}>
            <RotateCcw size={16} /> Tentar de novo
          </button>
          <button className="botao-texto" onClick={desistir}>
            Desistir e ver a solução
          </button>
        </>
      )}

      {final && (
        <div className={`feedback ${corretoFinal ? 'feedback--correto' : 'feedback--errado'}`}>
          <div className="feedback__titulo">
            {corretoFinal ? <Check size={18} /> : <X size={18} />}
            <strong>{corretoFinal ? 'Correto! Código de verdade.' : 'Quase lá — a solução tá no editor.'}</strong>
          </div>
          <p>{exercicio.explicacao}</p>
        </div>
      )}
    </div>
  );
}
