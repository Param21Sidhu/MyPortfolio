import styles from './cssModules/ActionLink.module.css'

function ActionLink({
  href,
  children,
  variant = 'primary',
  icon: Icon,
  className = '',
  ...linkProps
}) {
  return (
    <a
      href={href}
      className={`${styles.actionLink} ${className}`.trim()}
      data-variant={variant}
      {...linkProps}
    >
      {children}
      {Icon && <Icon size={18} aria-hidden="true" />}
    </a>
  )
}

export default ActionLink
