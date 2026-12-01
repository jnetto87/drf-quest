import { useState } from 'react';
import { Flame, Gem, X, RefreshCw } from 'lucide-react';
import { proximoMarcoXP, obterSemanaAtual } from '../progress/store.js';
import { contarTotais } from '../curriculum/index.js';
import PainelSincronizacao from './PainelSincronizacao.jsx';

const PASSO_XP = 175;

export default function Cabecalho({ progresso, onProgressoAtualizado }) {
  const [modalAberto, setModalAberto] = useState(null); // 'xp' | 'streak' | 'sync' | null

  return (
    <header className="cabecalho">
      <div className="cabecalho__conteudo">
        <span className="cabecalho__logo">
          DRF<span className="cabecalho__logo-destaque">Quest</span>
        </span>

        <div className="cabecalho__indicadores">
          <button
            className="icone-botao cabecalho__sync"
            onClick={() => setModalAberto('sync')}
            aria-label="Sincronizar progresso"
          >
            <RefreshCw size={18} />
          </button>
          <button
            className="indicador indicador--streak"
            onClick={() => setModalAberto('streak')}
            aria-label="Ver detalhes da sequência de estudos"
          >
            <Flame size={18} />
            <span>{progresso.streak}</span>
          </button>
          <button className="indicador indicador--xp" onClick={() => setModalAberto('xp')} aria-label="Ver detalhes do XP">
            <Gem size={18} />
            <span>{progresso.xp}</span>
          </button>
        </div>
      </div>

      {modalAberto === 'xp' && <ModalXP progresso={progresso} onFechar={() => setModalAberto(null)} />}
      {modalAberto === 'streak' && <ModalStreak progresso={progresso} onFechar={() => setModalAberto(null)} />}
      {modalAberto === 'sync' && (
        <PainelSincronizacao
          progresso={progresso}
          onFechar={() => setModalAberto(null)}
          onProgressoAtualizado={onProgressoAtualizado}
        />
      )}
    </header>
  );
}

function ModalXP({ progresso, onFechar }) {
  const marco = proximoMarcoXP(progresso.xp, PASSO_XP);
  const marcoAnterior = marco - PASSO_XP;
  const progressoNoMarco = progresso.xp - marcoAnterior;
  const percentual = Math.round((progressoNoMarco / PASSO_XP) * 100);

  const { licoes: totalLicoes, exercicios: totalExercicios } = contarTotais();
  const licoesConcluidas = Object.keys(progresso.licoesConcluidas).length;
  const exerciciosConcluidos = Object.values(progresso.licoesConcluidas).reduce(
    (soma, l) => soma + l.total,
    0
  );

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal-cartao" onClick={(e) => e.stopPropagation()}>
        <button className="icone-botao modal-cartao__fechar" onClick={onFechar} aria-label="Fechar">
          <X size={20} />
        </button>

        <div className="modal-cartao__icone" style={{ color: 'var(--color-accent)' }}>
          <Gem size={36} />
        </div>
        <h3 className="modal-cartao__titulo">Seu XP</h3>
        <div className="modal-cartao__numero-grande">{progresso.xp}</div>
        <div className="modal-cartao__rotulo">XP acumulado</div>

        <div className="modal-progresso">
          <div
            className="modal-progresso__preenchida modal-progresso__preenchida--xp"
            style={{ width: `${percentual}%` }}
          />
        </div>
        <p className="modal-progresso__texto">
          {progresso.xp} / {marco} XP até o próximo marco
        </p>

        <div className="modal-stats">
          <div className="modal-stats__item">
            <span>Lições concluídas</span>
            <strong>
              {licoesConcluidas}/{totalLicoes}
            </strong>
          </div>
          <div className="modal-stats__item">
            <span>Exercícios concluídos</span>
            <strong>
              {exerciciosConcluidos}/{totalExercicios}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModalStreak({ progresso, onFechar }) {
  const semana = obterSemanaAtual(progresso.diasEstudados);
  const estudouHoje = semana.some((d) => d.hoje && d.estudado);

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal-cartao" onClick={(e) => e.stopPropagation()}>
        <button className="icone-botao modal-cartao__fechar" onClick={onFechar} aria-label="Fechar">
          <X size={20} />
        </button>

        <div className="modal-cartao__icone" style={{ color: '#ff9600' }}>
          <Flame size={36} />
        </div>
        <h3 className="modal-cartao__titulo">Sequência de estudos</h3>
        <div className="modal-cartao__numero-grande">{progresso.streak}</div>
        <div className="modal-cartao__rotulo">dias seguidos</div>

        <div className="semana-grid">
          {semana.map((dia, i) => (
            <div key={i} className="semana-dia-coluna">
              <span className="semana-dia-letra">{dia.letra}</span>
              <div
                className={`semana-dia ${dia.estudado ? 'semana-dia--estudado' : ''} ${
                  dia.hoje ? 'semana-dia--hoje' : ''
                }`}
              >
                {dia.estudado && <Flame size={14} />}
              </div>
            </div>
          ))}
        </div>

        <p className="modal-progresso__texto">
          {estudouHoje
            ? 'Você já estudou hoje — sequência garantida! 🔥'
            : 'Complete um exercício hoje pra manter sua sequência viva.'}
        </p>
      </div>
    </div>
  );
}
