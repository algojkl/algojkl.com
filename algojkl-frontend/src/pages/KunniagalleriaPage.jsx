import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import StarterImage from '../common/StarterImage'
import SectionNavigation from '../common/SectionNavigation'
import halli2022 from '../images/halli_2022.png'

import PersonCard from '../components/PersonCard.jsx'
import Perustajat from '../components/perustajat.jsx'
import VuodenAlgolaiset from '../components/vuodenAlgolaiset.jsx'

import {
  vuodenAlgolaiset,
  kunniajasenet,
  perustajat2022,
} from '../PageData/kunniaData'
import usePageStarterImages from '../hooks/usePageStarterImages'

const KunniagalleriaPage = () => {
  const { t } = useTranslation('common')
  const starterImages = usePageStarterImages('kunniagalleria')

  return (
    <div className="honour-page">
      <StarterImage
        desktopImage={starterImages.desktop}
        mobileImage={starterImages.mobile}
        alt={t('pages.kunniagalleria.alt')}
      />

      <div className="honour-page-inner">
        <header className="honour-intro">
          <span className="honour-eyebrow">ALGO RY / EST. 2022</span>
          <h1>{t('pages.kunniagalleria.alt')}</h1>
          <p>{t('pages.kunniagalleria.intro')}</p>
        </header>

        <SectionNavigation
          title={t('pages.kunniagalleria.alt')}
          items={[
            { id: 'honorary-members', label: t('pages.kunniagalleria.honoraryNav') },
            { id: 'annual-awards', label: t('pages.kunniagalleria.yearlyNav') },
            { id: 'founding-board', label: t('pages.kunniagalleria.foundersNav') },
          ]}
        >
          <section className="honour-section" id="honorary-members">
            <div className="honour-section-heading">
              <h2>{t('pages.kunniagalleria.honoraryTitle')}</h2>
            </div>
            <div className="honour-roll">
              <div className="honour-roll-intro">
                <span className="honour-index" aria-hidden="true">// 01</span>
                <p>{t('pages.kunniagalleria.honoraryDescription')}</p>
              </div>
              <ul className="honour-member-list">
                {kunniajasenet.map((person) => (
                  <PersonCard key={`${person.name}-${person.year}`} {...person} list />
                ))}
              </ul>
            </div>
          </section>

          <section className="honour-section" id="annual-awards">
            <div className="honour-section-heading">
              <h2>{t('pages.kunniagalleria.yearlyTitle')}</h2>
            </div>
            <div className="honour-description">
              <span className="honour-index" aria-hidden="true">// 02</span>
              <p>{t('pages.kunniagalleria.yearlyDescription')}</p>
            </div>
            <VuodenAlgolaiset people={vuodenAlgolaiset} />
          </section>

          <Perustajat image={halli2022} members={perustajat2022} year={2022} />
          <div className="honour-archive">
            <div>
              <span className="honour-eyebrow">{t('pages.kunniagalleria.archiveLabel')}</span>
              <p>{t('pages.kunniagalleria.archiveDescription')}</p>
            </div>
            <Link to="/entiset-hallitukset">
              {t('pages.kunniagalleria.archiveLink')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </SectionNavigation>
      </div>
    </div>
  )
}

export default KunniagalleriaPage
