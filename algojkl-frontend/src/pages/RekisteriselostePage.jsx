import React from 'react'
import { useTranslation } from 'react-i18next'
import StarterImage from '../common/StarterImage'
import SectionNavigation from '../common/SectionNavigation'
import usePageStarterImages from '../hooks/usePageStarterImages'

/**
 * Yksittäinen osio rekisteriselosteesta
 * @param {Object} props - Komponentin propsit
 * @param {string} props.title - Osion otsikko
 * @param {JSX.Element} props.content - Osion sisältö JSX-muodossa
 */
const Section = ({ id, title, content }) => (
  <div className="rekisteri-section" id={id}>
    <h2>{title}</h2>
    <p>{content}</p>
  </div>
)

/**
 * RekisteriselostePage-komponentti
 * Tämä komponentti renderöi jäsenrekisteriseloste-sivun, joka sisältää:
 * 1. StarterImage-komponentin pääbannerin kuvan renderöintiin (desktop ja mobile).
 * 2. Jäsenrekisteriselosteen eri osiot, jotka on määritelty lokalisaatiotiedostossa.
 */
const RekisteriselostePage = () => {
  const { t } = useTranslation('common')
  const starterImages = usePageStarterImages('rekisteriseloste')
  const sections = t('pages.rekisteriseloste.sections', { returnObjects: true })

  return (
    <div>
      <StarterImage
        desktopImage={starterImages.desktop}
        mobileImage={starterImages.mobile}
        alt={t('pages.rekisteriseloste.title')}
      />
      <div className="seloste-container">
        <h1>{t('pages.rekisteriseloste.title')}</h1>
        <SectionNavigation title={t('pages.rekisteriseloste.title')} items={sections.map((section, index) => ({
          id: `privacy-${index + 1}`,
          label: section.title,
        }))}>
        <div className="seloste-container-items">
          {sections.map((section, idx) => (
            <Section key={idx} id={`privacy-${idx + 1}`} title={section.title} content={section.content} />
          ))}
        </div>
        </SectionNavigation>
      </div>
    </div>
  )
}

export default RekisteriselostePage
