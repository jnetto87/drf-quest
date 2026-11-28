import { Flame, Star, Target, BookCheck } from 'lucide-react';
import { unidades } from '../curriculum/unidade1.js';

function contarTotalLicoes() {
  return unidades.reduce((soma, u) => soma + u.licoes.length, 0);
}

export default function Estatisticas({ progresso }) {
  const totalLicoes = contarTotalLicoes();
  const licoesConcluidas = Object.keys(progresso.licoesConcluidas).length;
  const taxaAcerto =
    progresso.exerciciosRespondidos > 0
      ? Math.round((progresso.acertosTotais / progresso.exerciciosRespondidos) * 100)
      : 0;

  const cartoes = [
    { icone: <Star size={22} />, valor: progresso.xp, rotulo: 'XP total' },
    { icone: <Flame size={22} />, valor: progresso.streak, rotulo: 'Dias seguidos estudando' },
    { icone: <Target size={22} />, valor: `${taxaAcerto}%`, rotulo: 'Taxa de acerto' },
    { icone: <BookCheck size={22} />, valor: `${licoesConcluidas}/${totalLicoes}`, rotulo: 'Lições concluídas' },
  ];

  return (
    <div className="estatisticas">
      <div className="estatisticas__grid">
        {cartoes.map((c) => (
          <div key={c.rotulo} className="cartao-estatistica">
            <div className="cartao-estatistica__icone">{c.icone}</div>
            <div className="cartao-estatistica__valor">{c.valor}</div>
            <div className="cartao-estatistica__rotulo">{c.rotulo}</div>
          </div>
        ))}
      </div>
      <p className="estatisticas__detalhe">
        {progresso.exerciciosRespondidos} exercícios respondidos no total, {progresso.acertosTotais} certos.
      </p>
    </div>
  );
}
