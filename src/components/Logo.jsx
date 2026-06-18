export default function Logo({ compact = false }) {
  return (
    <a className={compact ? 'logo logo-compact' : 'logo'} href="#home" aria-label="Luke Digital Studio">
      <span className="logo-symbol">
        <img src="/luke-logo-icon.jpg" alt="Luke logo" />
      </span>
      <span className="logo-copy">
        <span className="logo-name">LUKE</span>
        <span className="logo-studio">Digital Studio</span>
      </span>
    </a>
  )
}
