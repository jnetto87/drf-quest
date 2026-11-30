import { supabase } from './supabaseClient.js';
import { substituirProgresso } from '../progress/store.js';

const TABELA = 'progresso_drf_quest';

// Resultado sempre no formato { status, mensagem, progresso? }
// status: 'sem_configuracao' | 'erro' | 'erro_pin' | 'enviado' | 'baixado'
export async function sincronizar({ usuario, pin, progressoLocal }) {
  if (!supabase) {
    return {
      status: 'sem_configuracao',
      mensagem: 'Sincronização ainda não configurada neste projeto (falta o .env com as chaves do Supabase).',
    };
  }

  const usuarioLimpo = usuario.trim();
  const pinLimpo = pin.trim();

  if (!usuarioLimpo || !pinLimpo) {
    return { status: 'erro', mensagem: 'Preenche usuário e código antes de sincronizar.' };
  }

  if (pinLimpo.length < 6 || pinLimpo.length > 20) {
    return { status: 'erro', mensagem: 'O código precisa ter entre 6 e 20 caracteres (letras, números e símbolos valem).' };
  }

  const { data: registro, error: erroBusca } = await supabase
    .from(TABELA)
    .select('*')
    .eq('usuario', usuarioLimpo)
    .maybeSingle();

  if (erroBusca) {
    console.error('Erro ao buscar na Supabase:', erroBusca);
    return {
      status: 'erro',
      mensagem: `Erro de verdade do Supabase: "${erroBusca.message}". Se mencionar "relation" ou "does not exist", a tabela não foi criada — roda o supabase-setup.sql. Se mencionar "RLS" ou "policy", falta liberar a política de acesso.`,
    };
  }

  // Usuário novo: cria o registro na nuvem já com o progresso deste aparelho.
  if (!registro) {
    const { error: erroInsercao } = await supabase.from(TABELA).insert({
      usuario: usuarioLimpo,
      pin: pinLimpo,
      dados: progressoLocal,
      atualizado_em: progressoLocal.atualizadoEm || new Date().toISOString(),
    });

    if (erroInsercao) {
      console.error('Erro ao inserir na Supabase:', erroInsercao);
      return { status: 'erro', mensagem: `Erro ao criar na nuvem: "${erroInsercao.message}"` };
    }

    return { status: 'enviado', mensagem: 'Usuário criado — progresso deste aparelho enviado pra nuvem.' };
  }

  if (registro.pin !== pinLimpo) {
    return { status: 'erro_pin', mensagem: 'Código incorreto pra esse usuário.' };
  }

  const remotoEm = new Date(registro.atualizado_em).getTime();
  const localEm = progressoLocal.atualizadoEm ? new Date(progressoLocal.atualizadoEm).getTime() : 0;

  // A nuvem tem algo mais novo que esse aparelho (ex: você estudou em outro celular) → baixa.
  if (remotoEm > localEm) {
    await substituirProgresso(registro.dados);
    return {
      status: 'baixado',
      mensagem: 'A nuvem tinha um progresso mais recente — baixado pra esse aparelho.',
      progresso: registro.dados,
    };
  }

  // Esse aparelho está igual ou mais atualizado → envia pra nuvem.
  const { error: erroAtualizacao } = await supabase
    .from(TABELA)
    .update({ dados: progressoLocal, atualizado_em: progressoLocal.atualizadoEm })
    .eq('usuario', usuarioLimpo);

  if (erroAtualizacao) {
    console.error('Erro ao atualizar na Supabase:', erroAtualizacao);
    return { status: 'erro', mensagem: `Erro ao enviar pra nuvem: "${erroAtualizacao.message}"` };
  }

  return { status: 'enviado', mensagem: 'Progresso deste aparelho enviado pra nuvem.' };
}
