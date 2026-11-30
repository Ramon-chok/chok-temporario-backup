'use client'

const NOVO_SISTEMA_URL = 'https://cockpit.chokdistribuidora.com.br/'

/**
 * Faixa fixa no topo da página avisando sobre a migração para o novo sistema.
 * Não pode ser fechada. A altura é definida por --aviso-novo-sistema-h (globals.css),
 * que também desloca body, header e sidebar para que nada fique escondido.
 */
export default function AvisoNovoSistema() {
  return (
    <div
      role="region"
      aria-label="Aviso de novo sistema"
      className="aviso-novo-sistema fixed inset-x-0 top-0 z-[2000] flex items-center justify-center gap-3 px-4 bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-md"
    >
      <svg className="hidden sm:block h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <p className="min-w-0 truncate text-sm">
        <strong className="font-semibold">Estamos de sistema novo!</strong>
        <span className="hidden md:inline"> Este sistema será substituído pelo Cockpit Chok.</span>
      </p>
      <a
        href={NOVO_SISTEMA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
      >
        Acessar novo sistema
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>
    </div>
  )
}
