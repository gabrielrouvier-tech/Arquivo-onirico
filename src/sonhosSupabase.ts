
import { supabase } from './supabase'
import type {
  Sonho,
  Comentario,
  Interpretacao,
  QualidadeSonho,
} from './tipos'

function validarSonhoId(sonhoId: string) {
  if (!/^\d+$/.test(sonhoId)) {
    throw new Error('Este sonho não possui um ID válido no banco de dados.')
  }
  return sonhoId
}

function obterQualidade(row: any): QualidadeSonho {
  if (
    row.qualidade === 'comum' ||
    row.qualidade === 'lucido' ||
    row.qualidade === 'projecao_astral'
  ) {
    return row.qualidade
  }

  return row.lucido === true ? 'lucido' : 'comum'
}

export async function salvarSonhoSupabase(
  sonho: Omit<Sonho, 'id'>,
  userId: string,
) {
  const { data, error } = await supabase
    .from('sonhos')
    .insert({
      titulo: sonho.titulo,
      relato: sonho.relato,
      data: sonho.data,
      registradoEm: sonho.registradoEm,
      autor: sonho.autor,
      visibilidade: 'publico',
      user_id: userId,
      emocoes: sonho.emocoes,
      personagens: sonho.personagens,
      cenarios: sonho.cenarios,
      simbolos: sonho.simbolos,
      qualidade: sonho.qualidade ?? 'comum',
      lucido: sonho.qualidade === 'lucido',
      periodo: sonho.periodo,
      paralisia_sono: sonho.paralisiaSono,
    })
    .select('id')
    .single()

  if (error) throw error

  return String(data.id)
}

export async function carregarSonhosPublicosSupabase(): Promise<Sonho[]> {
  const { data, error } = await supabase
    .from('sonhos')
    .select('*')
    .eq('visibilidade', 'publico')
    .order('data', { ascending: false })

  if (error) throw error

  return (data ?? []).map((row: any) => {
    const qualidade = obterQualidade(row)

    return {
      id: String(row.id),
      titulo: row.titulo,
      relato: row.relato,
      data: row.data,
      registradoEm: row.registradoEm ?? row.registradoem ?? row.created_at,
      autor: row.autor,
      visibilidade: row.visibilidade,
      emocoes: row.emocoes ?? [],
      personagens: row.personagens ?? [],
      cenarios: row.cenarios ?? [],
      simbolos: row.simbolos ?? [],
      qualidade,
      lucido: qualidade === 'lucido',
      periodo: row.periodo ?? 'indefinido',
      paralisiaSono: row.paralisia_sono ?? 'nao_sei',
    }
  })
}

// CURTIDAS

export async function carregarCurtidasSupabase(
  sonhoId: string,
  userId: string | null,
): Promise<{ total: number; curtiu: boolean }> {
  const id = validarSonhoId(sonhoId)

  const consultaTotal = supabase
    .from('curtidas')
    .select('id', { count: 'exact', head: true })
    .eq('sonho_id', id)

  const consultaUsuario = userId
    ? supabase
        .from('curtidas')
        .select('id')
        .eq('sonho_id', id)
        .eq('user_id', userId)
        .maybeSingle()
    : Promise.resolve({ data: null, error: null })

  const [resultadoTotal, resultadoUsuario] = await Promise.all([
    consultaTotal,
    consultaUsuario,
  ])

  if (resultadoTotal.error) throw resultadoTotal.error
  if (resultadoUsuario.error) throw resultadoUsuario.error

  return {
    total: resultadoTotal.count ?? 0,
    curtiu: Boolean(resultadoUsuario.data),
  }
}

export async function salvarCurtidaSupabase(
  sonhoId: string,
  userId: string,
): Promise<void> {
  const { error } = await supabase
    .from('curtidas')
    .insert({
      sonho_id: validarSonhoId(sonhoId),
      user_id: userId,
    })

  if (error) throw error
}

export async function removerCurtidaSupabase(
  sonhoId: string,
  userId: string,
): Promise<void> {
  const { error } = await supabase
    .from('curtidas')
    .delete()
    .eq('sonho_id', validarSonhoId(sonhoId))
    .eq('user_id', userId)

  if (error) throw error
}

// COMENTÁRIOS

export async function carregarComentariosSupabase(
  sonhoId: string,
): Promise<Comentario[]> {
  const { data, error } = await supabase
    .from('comentarios')
    .select('*')
    .eq('sonho_id', validarSonhoId(sonhoId))
    .order('criado_em', { ascending: true })

  if (error) throw error

  return (data ?? []).map((row: any) => ({
    id: String(row.id),
    sonhoId: String(row.sonho_id),
    autor: row.autor,
    quando: row.criado_em,
    texto: row.conteudo,
  }))
}

export async function salvarComentarioSupabase(
  sonhoId: string,
  autor: string,
  texto: string,
): Promise<Comentario> {
  const { data, error } = await supabase
    .from('comentarios')
    .insert({
      sonho_id: validarSonhoId(sonhoId),
      autor,
      conteudo: texto,
    })
    .select('*')
    .single()

  if (error) throw error

  return {
    id: String(data.id),
    sonhoId: String(data.sonho_id),
    autor: data.autor,
    quando: data.criado_em,
    texto: data.conteudo,
  }
}

// INTERPRETAÇÕES

export async function carregarInterpretacoesSupabase(
  sonhoId: string,
): Promise<Interpretacao[]> {
  const { data, error } = await supabase
    .from('interpretacoes')
    .select('*')
    .eq('sonho_id', validarSonhoId(sonhoId))
    .order('criado_em', { ascending: true })

  if (error) throw error

  return (data ?? []).map((row: any) => ({
    id: String(row.id),
    sonhoId: String(row.sonho_id),
    autor: row.autor,
    quando: row.criado_em,
    escola: 'livre',
    texto: row.conteudo,
  }))
}

export async function salvarInterpretacaoSupabase(
  sonhoId: string,
  autor: string,
  texto: string,
): Promise<Interpretacao> {
  const { data, error } = await supabase
    .from('interpretacoes')
    .insert({
      sonho_id: validarSonhoId(sonhoId),
      autor,
      tipo: 'livre',
      conteudo: texto,
    })
    .select('*')
    .single()

  if (error) throw error

  return {
    id: String(data.id),
    sonhoId: String(data.sonho_id),
    autor: data.autor,
    quando: data.criado_em,
    escola: 'livre',
    texto: data.conteudo,
  }
}
