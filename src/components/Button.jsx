export default function Button({ href, children, variant = 'primary', external = false }) {
  const className = variant === 'secondary' ? 'btn btn-secondary' : 'btn btn-primary'

  return (
    <a className={className} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      {children}
    </a>
  )
}
