import React from 'react'
import { useTranslation } from 'react-i18next'
import StarterImage from '../common/StarterImage'
import SectionNavigation from '../common/SectionNavigation'
import Vaihtovuosi from '../components/kansainvalisyys/Vaihtovuosi'
import Vaihtovinkit from '../components/kansainvalisyys/Vaihtovinkit'
import VaihtoOhjelmat from '../components/kansainvalisyys/VaihtoOhjelmat'
import Sivustot from '../components/kansainvalisyys/Sivustot'
import Kielitodistukset from '../components/kansainvalisyys/Kielitodistukset'
import usePageStarterImages from '../hooks/usePageStarterImages'

/**
 * KansainvalisyysPage-komponentti
 * Tämä komponentti renderöi kansainvälisyys-sivun sisällön, joka sisältää:
 * 1. StarterImage-komponentin pääbannerin kuvan renderöintiin (desktop ja mobile).
 * 2. Useita alikomponentteja kansainvälisyyteen liittyvän tiedon renderöintiin:
 *    - Vaihtovuosi: tietoa vaihto-opiskelusta.
 *    - Vaihtovinkit: hyödyllisiä vinkkejä vaihto-opiskeluun.
 *    - VaihtoOhjelmat: tiedot eri vaihto-ohjelmista.
 *    - Sivustot: linkkejä hyödyllisiin sivustoihin.
 *    - Kielitodistukset: tietoa vaadituista kielitodistuksista.
 */

const KansainvalisyysPage = () => {
  const { t } = useTranslation('common')
  const starterImages = usePageStarterImages('kansainvalisyys')

  return (
    <div>
      <StarterImage
        desktopImage={starterImages.desktop}
        mobileImage={starterImages.mobile}
        alt={t('pages.kansainvalisyys.alt')}
      />
      <div className="kansainvalisyys-container">
        <h1>{t('pages.kansainvalisyys.title')}</h1>
        <SectionNavigation title={t('pages.kansainvalisyys.title')} items={[
          { id: 'exchange-year', label: t('pages.kansainvalisyys.yearClockTitle') },
          { id: 'exchange-tips', label: t('pages.kansainvalisyys.tips.title') },
          { id: 'exchange-programmes', label: t('pages.international.title') },
          { id: 'exchange-sites', label: t('pages.kansainvalisyys.sites.title') },
          { id: 'language-certificates', label: t('pages.kansainvalisyys.languageCertificates.title') },
        ]}>
        <div id="exchange-year"><Vaihtovuosi /></div>
        <div id="exchange-tips"><Vaihtovinkit /></div>
        <div id="exchange-programmes"><VaihtoOhjelmat /></div>
        <div id="exchange-sites"><Sivustot /></div>
        <div id="language-certificates"><Kielitodistukset /></div>
        </SectionNavigation>
      </div>
    </div>
  )
}

export default KansainvalisyysPage
