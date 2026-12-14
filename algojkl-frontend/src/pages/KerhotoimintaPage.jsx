import React from 'react'
import { useTranslation } from 'react-i18next'
import StarterImage from '../common/StarterImage'
import SectionNavigation from '../common/SectionNavigation'
import usePageStarterImages from '../hooks/usePageStarterImages'

import KerhotSection from '../components/Kerhotoiminta/KerhotSection'
import NewClubSection from '../components/Kerhotoiminta/NewClubSection'
import SupportSection from '../components/Kerhotoiminta/SupportSection'

/**
 * KerhotoimintaPage
 *
 * Pääkomponentti, joka kokoaa kerhotoimintaa koskevan sisällön.
 * Renderöi:
 * - StarterImage ylhäällä
 * - KerhotSection: olemassa olevat kerhot
 * - NewClubSection: ohjeet uuden kerhon perustamiseen
 * - SupportSection: kerhoille tarjottava tuki
 */
const KerhotoimintaPage = () => {
  const { t } = useTranslation('common')
  const starterImages = usePageStarterImages('kerhotoiminta')
  const kerhot = Object.values(
    t('pages.kerhotoiminta.kerhot', { returnObjects: true }),
  )
  const newClub = t('pages.kerhotoiminta.newClub', { returnObjects: true })
  const support = t('pages.kerhotoiminta.support', { returnObjects: true })

  return (
    <div>
      <StarterImage
        desktopImage={starterImages.desktop}
        mobileImage={starterImages.mobile}
        alt={t('pages.kerhotoiminta.title')}
      />
      <div className="kerhotoiminta-container">
        <h1>{t('pages.kerhotoiminta.title')}</h1>
        <p>{t('pages.kerhotoiminta.intro')}</p>

        <SectionNavigation title={t('pages.kerhotoiminta.title')} items={[
          { id: 'clubs', label: t('pages.kerhotoiminta.sectionTitle') },
          { id: 'new-club', label: newClub.title },
          { id: 'club-support', label: support.title },
        ]}>
        <div id="clubs"><KerhotSection kerhot={kerhot} /></div>
        <div id="new-club"><NewClubSection newClub={newClub} /></div>
        <div id="club-support"><SupportSection support={support} /></div>
        </SectionNavigation>
      </div>
    </div>
  )
}

export default KerhotoimintaPage
