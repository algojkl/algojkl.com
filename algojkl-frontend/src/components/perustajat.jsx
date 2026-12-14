import React from 'react'
import { useTranslation } from 'react-i18next'

const Perustajat = ({ image, members, year }) => {
  const { t } = useTranslation('common')

  return (
    <section className="honour-section" id="founding-board">
      <div className="honour-section-heading">
        <h2>{t('pages.perustajat.title', { year })}</h2>
      </div>
      <div className="honour-founders">
        <div className="honour-founders-image">
          <img src={image} alt={t('pages.perustajat.title', { year })} loading="lazy" />
          <span aria-hidden="true">EST. {year}</span>
        </div>
        <div className="honour-founders-content">
          <span className="honour-index" aria-hidden="true">// 03</span>
          <p>{t('pages.kunniagalleria.foundersDescription')}</p>
          <ul className="honour-founders-list">
            {members.map((member) => (
              <li key={member.name}>
                <strong>{member.name}</strong>
                <span>{member.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Perustajat
