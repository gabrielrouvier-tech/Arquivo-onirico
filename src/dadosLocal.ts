
import type { Perfil, Sonho, Visibilidade } from './tipos'

const PERFIL_CHAVE = 'arquivo-onirico.perfil'
const SONHOS_CHAVE = 'arquivo-onirico.sonhos'

export function carregarPerfil(): Perfil | null {
  try {
    const bruto = localStorage.getItem(PERFIL_CHAVE)
    if (!bruto) return null
    const dados = JSON.parse(bruto) as Perfil
    if (!dados?.pseudonimo) return null
    return dados
  } catch {
    return null
  }
}

export function salvarPerfil(perfil: Perfil): void {
  localStorage.setItem(PERFIL_CHAVE, JSON.stringify(perfil))
}

export function carregarSonhosProprios(): Sonho[] {
  try {
    const bruto = localStorage.getItem(SONHOS_CHAVE)
    if (!bruto) return []

    const dados = JSON.parse(bruto) as Partial<Sonho>[]

    if (!Array.isArray(dados)) return []

    return dados.map((sonho) => ({
      ...sonho,
      periodo: sonho.periodo ?? 'indefinido',
      paralisiaSono: sonho.paralisiaSono ?? 'nao_sei',
    })) as Sonho[]
  } catch {
    return []
  }
}

export function salvarSonhoProprio(
  sonho: Sonho,
  existentes: Sonho[],
): void {
  localStorage.setItem(SONHOS_CHAVE, JSON.stringify([sonho, ...existentes]))
}

export function dataHoje(): string {
  const agora = new Date()
  const mes = String(agora.getMonth() + 1).padStart(2, '0')
  const dia = String(agora.getDate()).padStart(2, '0')
  return `${agora.getFullYear()}-${mes}-${dia}`
}

export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split('-').map(Number)
  if (!ano || !mes || !dia) return iso
  return new Date(ano, mes - 1, dia).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export function rotuloVisibilidade(v: Visibilidade): string {
  return v === 'publico' ? 'Público' : 'Privado'
}
