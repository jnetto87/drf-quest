import { useEffect, useState } from 'react';
import { X, CloudUpload, CloudDownload, RefreshCw } from 'lucide-react';
import { carregarCredenciais, salvarCredenciais } from '../sync/credenciais.js';
import { sincronizar } from '../sync/sync.js';

export default function PainelSincronizacao({ progresso, onFechar, onProgressoAtualizado }) {
  const [usuario, setUsuario] = useState('');
  const [pin, setPin] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [resultado, setResultado] = useState(null); // { status, mensagem }

  useEffect(() => {
    carregarCredenciais().then((c) => {
      setUsuario(c.usuario);
      setPin(c.pin);
    });
  }, []);

  async function handleSincronizar() {
    setCarregando(true);
    setResultado(null);

    const res = await sincronizar({ usuario, pin, progressoLocal: progresso });
    setResultado(res);
    setCarregando(false);

    if (res.status === 'enviado' || res.status === 'baixado') {
      await salvarCredenciais({ usuario: usuario.trim(), pin: pin.trim() });
      if (res.status === 'baixado') {
        onProgressoAtualizado();
      }
    }
  }

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal-cartao modal-cartao--sync" onClick={(e) => e.stopPropagation()}>
        <button className="icone-botao modal-cartao__fechar" onClick={onFechar} aria-label="Fechar">
          <X size={20} />
        </button>

        <div className="modal-cartao__icone" style={{ color: 'var(--color-accent)' }}>
          <RefreshCw size={32} />
        </div>
        <h3 className="modal-cartao__titulo-grande">Sincronizar progresso</h3>
        <p className="modal-cartao__descricao">
          Seu progresso fica salvo neste aparelho. Use um usuário e um código pra levar ele pra outro
          celular ou computador.
        </p>

        <div className="campo">
          <label htmlFor="sync-usuario">Usuário</label>
          <input
            id="sync-usuario"
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            placeholder="ex: jose"
            autoCapitalize="off"
            autoCorrect="off"
          />
        </div>

        <div className="campo">
          <label htmlFor="sync-pin">PIN de sincronização</label>
          <input
            id="sync-pin"
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="de 6 a 20 caracteres"
            maxLength={20}
            autoCapitalize="off"
            autoCorrect="off"
          />
          <span className="campo__dica">Pode ser qualquer texto — letras, números e símbolos. De 6 a 20 caracteres.</span>
        </div>

        <button className="botao botao--primario botao--grande" onClick={handleSincronizar} disabled={carregando}>
          {carregando ? 'Sincronizando...' : 'Sincronizar agora'}
        </button>

        {resultado && (
          <div className={`feedback feedback--sync feedback--${resultado.status === 'erro' || resultado.status === 'erro_pin' || resultado.status === 'sem_configuracao' ? 'errado' : 'correto'}`}>
            <div className="feedback__titulo">
              {resultado.status === 'baixado' && <CloudDownload size={18} />}
              {resultado.status === 'enviado' && <CloudUpload size={18} />}
              <strong>{resultado.mensagem}</strong>
            </div>
          </div>
        )}

        <p className="modal-cartao__rodape-nota">
          Primeira vez nesse usuário? O código vira a senha dele — guarda em um lugar seguro, não tem
          recuperação automática.
        </p>
      </div>
    </div>
  );
}
