import { Link } from 'react-router-dom'
import { usePageTransition } from './PageTransitionProvider'

export default function TransitionLink({
  to,
  onClick,
  target,
  skipTransition = false,
  children,
  ...props
}) {
  const { transitionTo } = usePageTransition()

  const handleClick = async (e) => {
    onClick?.(e)

    if (
      e.defaultPrevented ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      typeof to !== 'string'
    ) {
      return
    }

    e.preventDefault()
    await transitionTo(to, { skipTransition })
  }

  return (
    <Link to={to} target={target} onClick={handleClick} {...props}>
      {children}
    </Link>
  )
}