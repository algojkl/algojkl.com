import { useTranslation } from 'react-i18next'

const SectionNavigation = ({ title, items, children }) => {
  const { t } = useTranslation('common')

  const links = (
    <ol className="section-navigation-list">
      {items.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`}>{label}</a>
        </li>
      ))}
    </ol>
  )

  return (
    <div className="section-layout">
      <nav className="section-navigation" aria-label={t('a11y.onThisPage')}>
        <div className="section-navigation-desktop">
          <h2>{title}</h2>
          {links}
        </div>
        <details className="section-navigation-mobile">
          <summary>{title}</summary>
          {links}
        </details>
      </nav>
      <div className="section-content">{children}</div>
    </div>
  )
}

export default SectionNavigation
