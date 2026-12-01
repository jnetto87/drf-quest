import { useEffect, useState, useCallback } from 'react';
import { BookOpen, Dumbbell, BarChart3 } from 'lucide-react';
import Cabecalho from './components/Cabecalho.jsx';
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
        onConcluida={async () => {
          await atualizarProgresso();
          setLicaoAtiva(null);
        }}
      />
    );
  }

  return (
    <div className="app">
      <Cabecalho progresso={progresso} onProgressoAtualizado={atualizarProgresso} />

      <main className="app__conteudo">
        {aba === 'aprender' && (
          <Aprender progresso={progresso} onAbrirLicao={(licao) => setLicaoAtiva(licao)} />
        )}
        {aba === 'praticar' && (
          <Praticar progresso={progresso} onProgressoAtualizado={atualizarProgresso} />
        )}
        {aba === 'estatisticas' && <Estatisticas progresso={progresso} />}
      </main>

      <nav className="app__nav">
        <div className="app__nav-conteudo">
          {ABAS.map((item) => {
            const Icone = item.icone;
            const ativo = aba === item.id;
            return (
              <button
                key={item.id}
                className={`app__nav-item ${ativo ? 'app__nav-item--ativo' : ''}`}
                onClick={() => setAba(item.id)}
              >
                <span className="app__nav-icone">
                  <Icone size={22} strokeWidth={ativo ? 2.5 : 2} />
                </span>
                <span className="app__nav-rotulo">{item.rotulo}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
