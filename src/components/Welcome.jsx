import './Welcome.css';

// Tela de entrada leve: aparece só na primeira visita (quem chega pelo
// link compartilhado), explica o que é o app e some pra sempre depois
// do "Começar". Quem já tem progresso nunca vê.
export default function Welcome({ onComecar }) {
  return (
    <div className="welcome">
      <div className="welcome-badge">DRF Quest</div>
      <h1>Aprenda Django REST Framework fazendo, não só lendo.</h1>
      <p>
        Seções com lições curtas e exercícios, do fundamento de APIs até a
        sua primeira API de verdade com Django e DRF.
      </p>
      <ul className="welcome-points">
        <li>HTTP, rotas, serializers e viewsets explicados sem enrolação</li>
        <li>Exercícios com segunda chance: errou, tenta de novo</li>
        <li>Progresso salvo no aparelho, sem cadastro pra começar</li>
      </ul>
      <button className="botao botao--primario botao--grande" onClick={onComecar}>
        Começar a trilha
      </button>
    </div>
  );
}
