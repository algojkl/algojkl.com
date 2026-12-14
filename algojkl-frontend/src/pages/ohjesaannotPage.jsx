import React from 'react'
import { useTranslation } from 'react-i18next'
import StarterImage from '../common/StarterImage'
import SectionNavigation from '../common/SectionNavigation'
import JuhlanauhaMerkit from '../components/ohjesäännöt/JuhlanauhaMerkit'
import Haalarietiketti from '../components/ohjesäännöt/Haalarietiketti'
import Teekkari from '../components/ohjesäännöt/Teekkari'
import usePageStarterImages from '../hooks/usePageStarterImages'

/**
 * Merkit-sivu
 *
 * Tämä komponentti renderöi Merkit-sivun sisällön.
 * Sivulla näytetään:
 * 1. Starter-kuva (desktop ja mobiili)
 * 2. JuhlanauhaMerkit – osio, joka kertoo juhlanauhoista ja niiden merkityksestä
 * 3. Haalarietiketti – osio, joka selittää haalareiden käytön ja etiketin
 * 4. Teekkari – osio, joka esittelee teekkarikulttuuria ja siihen liittyviä käytäntöjä
 *
 */
const Merkit = () => {
  const { t } = useTranslation('common')
  const starterImages = usePageStarterImages('ohjesaannot')

  return (
    <div>
      <StarterImage
        desktopImage={starterImages.desktop}
        mobileImage={starterImages.mobile}
        alt="Kerhotoiminta"
      />
      <div className="Lakki-container">
        <SectionNavigation title={t('nav.links.guidelines')} items={[
          { id: 'ribbons', label: t('pages.ohjesaannot.title') },
          { id: 'teekkari', label: t('pages.ohjesaannot.teekkari.title') },
          { id: 'overalls', label: t('pages.ohjesaannot.haalarietiketti.title') },
        ]}>
        <div id="ribbons"><JuhlanauhaMerkit /></div>
        <div id="teekkari"><Teekkari /></div>
        <div id="overalls"><Haalarietiketti /></div>
        </SectionNavigation>
      </div>
    </div>
  )
}

export default Merkit
