import TransitionLink from '../transitions/TransitionLink'

export const ctaButtonClassName = 'cta-button group'

function CtaArrow() {
  return (
    <svg
      className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  )
}

export default function CtaButton({
  children,
  className = '',
  to,
  href,
  type = 'button',
  disabled,
  skipTransition,
  ...props
}) {
  const classes = className ? `${ctaButtonClassName} ${className}` : ctaButtonClassName
  const content = (
    <>
      <span className="translate-y-[0.05em]">{children}</span>
      <CtaArrow />
    </>
  )

  if (to) {
    return (
      <TransitionLink
        to={to}
        skipTransition={skipTransition}
        className={classes}
        {...props}
      >
        {content}
      </TransitionLink>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {content}
    </button>
  )
}
