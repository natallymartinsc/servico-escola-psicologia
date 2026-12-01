import { useEffect, useState } from 'react'

/** Roteamento por hash: funciona no GitHub Pages sem configuração extra. */
export function useRoute() {
  const get = () => window.location.hash.replace(/^#/, '') || '/hoje'
  const [route, setRoute] = useState(get)
  useEffect(() => {
    const on = () => {
      setRoute(get())
      window.scrollTo(0, 0)
      document.getElementById('conteudo')?.focus()
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export function go(path: string) {
  window.location.hash = path
}
