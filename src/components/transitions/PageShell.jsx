import { useLayoutEffect, useRef } from 'react'
import { usePageTransition } from './PageTransitionProvider'

export default function PageShell({ children }) {
  const shellRef = useRef(null)
  const { registerPageRef } = usePageTransition()

  useLayoutEffect(() => {
    registerPageRef(shellRef.current)
    return () => registerPageRef(null)
  }, [registerPageRef])

  return <div ref={shellRef}>{children}</div>
}
