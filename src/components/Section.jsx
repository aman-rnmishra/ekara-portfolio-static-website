export default function Section({ id, alt = false, dark = false, className = '', children }) {
  const cls = ['section', alt && 'section--alt', dark && 'section--dark', className].filter(Boolean).join(' ')
  return (
    <section id={id} className={cls}>
      <div className="container">{children}</div>
    </section>
  )
}
