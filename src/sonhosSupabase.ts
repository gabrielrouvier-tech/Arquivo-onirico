import { supabase } from './supabase'
import type { Sonho } from './tipos'

export async function salvarSonhoSupabase(sonho: Omit<Sonho, 'id'>) {
  const { data, error } = await supabase
    .from('sonhos')
    .insert({
      titulo: sonho.titulo,
      relato: sonho.relato,
      data: sonho.data,
      registradoEm: sonho.registradoEm,
      autor: sonho.autor,
      visibilidade: 'publico',
      emocoes: sonho.emocoes,
      personagens: sonho.personagens,
      cenarios: sonho.cenarios,
      simbolos: sonho.simbolos,
      lucido: sonho.lucido,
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

  return (data ?? []).map((row: any) => ({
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
    lucido: row.lucido ?? false,
  }))
}
