import TransitionLink from '../transitions/TransitionLink'

export const ctaButtonClassName =
  'theme-animate group relative inline-flex w-fit items-center gap-4 overflow-hidden bg-[var(--color-accent)] px-8 py-4 font-display text-xs uppercase tracking-[0.18em] text-[var(--color-button-text)] no-underline [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%)] transition-all duration-300 hover:brightness-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70'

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
