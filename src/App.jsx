import { useEffect, useState, useCallback } from 'react';
import { BookOpen, Compass, Dumbbell, BarChart3 } from 'lucide-react';
import Cabecalho from './components/Cabecalho.jsx';
import Welcome from './components/Welcome.jsx';
import Aprender from './pages/Aprender.jsx';
import Descobrir from './pages/Descobrir.jsx';
import Praticar from './pages/Praticar.jsx';
import Estatisticas from './pages/Estatisticas.jsx';
import LicaoView from './pages/LicaoView.jsx';
import { carregarProgresso } from './progress/store.js';
import { secoes, flattenLicoes } from './curriculum/index.js';
import { flattenDescobrir } from './curriculum/descobrir/index.js';

const ABAS = [
  { id: 'aprender', rotulo: 'Aprender', icone: BookOpen },
  { id: 'descobrir', rotulo: 'Descobrir', icone: Compass },
  { id: 'praticar', rotulo: 'Praticar', icone: Dumbbell },
  { id: 'estatisticas', rotulo: 'Estatísticas', icone: BarChart3 },
];

// Links por lição/aba via hash, igual ao PostgreSQL Quest:
// #/secao/1/unidade/5/licao/2, #/praticar, #/estatisticas.
// Dá pra compartilhar a lição exata e o Voltar do navegador funciona.
function hashDaLicao({ secao, unidade, licao }) {
  const numeroLicao = unidade.licoes.findIndex((l) => l.id === licao.id) + 1;
  return `#/secao/${secao.numero}/unidade/${unidade.numero}/licao/${numeroLicao}`;
}

function entradaDaHash(hash) {
  const m = hash.match(/^#\/secao\/(\d+)\/unidade\/(\d+)\/licao\/(\d+)$/);
  if (!m) return null;
  const secao = secoes.find((s) => s.numero === Number(m[1]));
  const unidade = secao?.unidades.find((u) => u.numero === Number(m[2]));
  const licao = unidade?.licoes[Number(m[3]) - 1];
  return licao ? { secao, unidade, licao } : null;
}

export default function App() {
  const [aba, setAba] = useState('aprender');
  const [progresso, setProgresso] = useState(null);
  const [licaoAtiva, setLicaoAtiva] = useState(null); // { secao, unidade, licao } | null
  const [secaoId, setSecaoId] = useState(null);
  const [seletorSecoesAberto, setSeletorSecoesAberto] = useState(false);
  const [mostrarWelcome, setMostrarWelcome] = useState(
    () => !localStorage.getItem('drf-quest-welcome-visto')
  );

  const atualizarProgresso = useCallback(async () => {
    const atual = await carregarProgresso();
    setProgresso({ ...atual });
  }, []);

  useEffect(() => {
    atualizarProgresso();
  }, [atualizarProgresso]);

  // Hash -> estado (abrir link direto, recarregar, botão Voltar)
  useEffect(() => {
    function aplicarHash() {
      const entrada = entradaDaHash(window.location.hash);
      if (entrada) {
        setLicaoAtiva(entrada);
        setMostrarWelcome(false);
        return;
      }
      const abaDaHash = ABAS.find((a) => window.location.hash === `#/${a.id}`);
      if (abaDaHash) {
        setLicaoAtiva(null);
        setAba(abaDaHash.id);
      } else if (!window.location.hash || window.location.hash === '#/') {
        setLicaoAtiva(null);
      }
    }
    aplicarHash();
    window.addEventListener('hashchange', aplicarHash);
    return () => window.removeEventListener('hashchange', aplicarHash);
  }, []);

  // Estado -> hash (sem disparar hashchange: pushState não dispara)
  useEffect(() => {
    const alvo = licaoAtiva && !licaoAtiva.minicurso ? hashDaLicao(licaoAtiva) : `#/${aba}`;
    if (window.location.hash !== alvo) window.history.pushState(null, '', alvo);
  }, [licaoAtiva, aba]);

  if (!progresso) {
    return <div className="tela-carregando">Carregando progresso...</div>;
  }

  if (licaoAtiva) {
    const flat = [...flattenLicoes(), ...flattenDescobrir()];
    const indice = flat.findIndex((item) => item.licao.id === licaoAtiva.licao.id);
    const proxima = indice >= 0 && indice < flat.length - 1 ? flat[indice + 1] : null;
    return (
      <LicaoView
        key={licaoAtiva.licao.id}
        secao={licaoAtiva.secao}
        unidade={licaoAtiva.unidade}
        licao={licaoAtiva.licao}
        onSair={() => setLicaoAtiva(null)}
        onConcluida={atualizarProgresso}
        onProximaLicao={proxima ? () => setLicaoAtiva(proxima) : null}
      />
    );
  }

  const semProgresso = Object.keys(progresso.licoesConcluidas).length === 0 && progresso.xp === 0;

  return (
    <div className="app">
      <Cabecalho
        progresso={progresso}
        onProgressoAtualizado={atualizarProgresso}
        onAbrirSecoes={aba === 'aprender' ? () => setSeletorSecoesAberto(true) : null}
      />

      <main className="app__conteudo">
        {mostrarWelcome && semProgresso ? (
          <Welcome
            onComecar={() => {
              localStorage.setItem('drf-quest-welcome-visto', '1');
              setMostrarWelcome(false);
            }}
          />
        ) : (
          <>
            {aba === 'aprender' && (
              <Aprender
                progresso={progresso}
                secaoId={secaoId}
                seletorAberto={seletorSecoesAberto}
                onFecharSeletor={() => setSeletorSecoesAberto(false)}
                onEscolherSecao={setSecaoId}
                onAbrirLicao={(licao) => {
                  const entrada = flattenLicoes().find((item) => item.licao.id === licao.id);
                  if (entrada) setLicaoAtiva(entrada);
                }}
              />
            )}
            {aba === 'descobrir' && (
              <Descobrir
                progresso={progresso}
                onAbrirLicao={(licao) => {
                  const entrada = flattenDescobrir().find((item) => item.licao.id === licao.id);
                  if (entrada) setLicaoAtiva(entrada);
                }}
              />
            )}
            {aba === 'praticar' && (
              <Praticar progresso={progresso} onProgressoAtualizado={atualizarProgresso} />
            )}
            {aba === 'estatisticas' && <Estatisticas progresso={progresso} />}
          </>
        )}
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
