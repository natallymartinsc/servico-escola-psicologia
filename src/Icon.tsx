const paths: Record<string, string> = {
  painel: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
  pacientes: 'M16 11a4 4 0 1 0-8 0M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21c0-4 3.6-6 8-6s8 2 8 6',
  prontuario: 'M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6',
  testagens: 'M9 3h6M10 3v6L5 19a2 2 0 0 0 1.8 2.8h10.4A2 2 0 0 0 19 19l-5-10V3',
  agenda: 'M4 5h16v16H4zM4 10h16M9 3v4M15 3v4',
  alertas: 'M12 3 2 20h20L12 3zM12 10v4M12 17v.5',
  supervisao: 'M9 12l2 2 4-4M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  sino: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  fechar: 'M6 6l12 12M18 6 6 18',
  info: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 11v6M12 7.5v.5',
  exclama: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 7v6M12 16.5v.5',
  bandeira: 'M5 21V4M5 4h11l-2 4 2 4H5',
  cadeado: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',
  mais: 'M12 5v14M5 12h14',
  check: 'M5 12l5 5L20 7',
}

export function Icon({ name, size = 18, label }: { name: keyof typeof paths | string; size?: number; label?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path d={paths[name] ?? ''} />
    </svg>
  )
}
