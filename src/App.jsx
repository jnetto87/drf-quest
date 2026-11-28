import { useEffect, useState, useCallback } from 'react';
import { BookOpen, Dumbbell, BarChart3 } from 'lucide-react';
import Aprender from './pages/Aprender.jsx';
import Praticar from './pages/Praticar.jsx';
import Estatisticas from './pages/Estatisticas.jsx';
import LicaoView from './pages/LicaoView.jsx';
import { carregarProgresso } from './progress/store.js';

const ABAS = [
  { id: 'aprender', rotulo: 'Aprender', icone: BookOpen },
  { id: 'praticar', rotulo: 'Praticar', icone: Dumbbell },
  { id: 'estatisticas', rotulo: 'Estatísticas', icone: BarChart3 },
];

export default function App() {
  const [aba, setAba] = useState('aprender');
  const [progresso, setProgresso] = useState(null);
  const [licaoAtiva, setLicaoAtiva] = useState(null);
  const [resumoConclusao, setResumoConclusao] = useState(null);

  const atualizarProgresso = useCallback(async () => {
    const atual = await carregarProgresso();
    setProgresso({ ...atual });
  }, []);

  useEffect(() => {
    atualizarProgresso();
  }, [atualizarProgresso]);

  if (!progresso) {
    return <div className="tela-carregando">Carregando progresso...</div>;
  }

  if (licaoAtiva) {
    return (
      <LicaoView
        licao={licaoAtiva}
        onSair={() => setLicaoAtiva(null)}
        onConcluida={async (resumo) => {
          await atualizarProgresso();
          setResumoConclusao(resumo);
          setLicaoAtiva(null);
        }}
      />
    );
  }

  return (
    <div className="app">
      <main className="app__conteudo">
        {resumoConclusao && (
          <div className="banner-conclusao">
            <strong>Lição concluída!</strong>
            <span>
              {resumoConclusao.acertos}/{resumoConclusao.total} exercícios certos
            </span>
            <button className="icone-botao" onClick={() => setResumoConclusao(null)}>
              ✕
            </button>
          </div>
        )}

        {aba === 'aprender' && (
          <Aprender progresso={progresso} onAbrirLicao={(licao) => setLicaoAtiva(licao)} />
        )}
        {aba === 'praticar' && (
          <Praticar progresso={progresso} onProgressoAtualizado={atualizarProgresso} />
        )}
        {aba === 'estatisticas' && <Estatisticas progresso={progresso} />}
      </main>

      <nav className="app__nav">
        {ABAS.map((item) => {
          const Icone = item.icone;
          return (
            <button
              key={item.id}
              className={`app__nav-item ${aba === item.id ? 'app__nav-item--ativo' : ''}`}
              onClick={() => setAba(item.id)}
            >
              <Icone size={22} />
              <span>{item.rotulo}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
