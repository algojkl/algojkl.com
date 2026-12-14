import React from 'react'
import { useTranslation } from 'react-i18next'
import StarterImage from '../common/StarterImage'
import SectionNavigation from '../common/SectionNavigation'
import ToimintaInfo from '../components/periaatteet/ToimintaInfo'
import TurvallisemmanTilanPeriaatteet from '../components/periaatteet/TTPeriaatteet'
import TapahtumienKayttaytymissannot from '../components/periaatteet/TapahtumienKayttaytymissannot'
import Yhdenvertaisuus from '../components/periaatteet/Yhdenvertaisuus'
import usePageStarterImages from '../hooks/usePageStarterImages'

/**
 * PeriaatteetPage-komponentti
 * Tämä komponentti renderöi Algon periaatteet -sivun sisällön, joka sisältää:
 * 1. StarterImage-komponentin pääbannerin kuvan renderöintiin (desktop ja mobile).
 * 2. Kolme alikomponenttia periaatteiden esittämiseen:
 *    - ToimintaInfo: tietoa Algon toiminnasta ja ohjeistuksista.
 *    - TurvallisemmanTilanPeriaatteet: säännöt turvallisen ja inklusiivisen ympäristön ylläpitämiseksi.
 *    - Yhdenvertaisuus: ohjeistukset yhdenvertaisuuden ja syrjimättömyyden edistämiseksi.
 */

const PeriaatteetPage = () => {
  const { t } = useTranslation('common')
  const starterImages = usePageStarterImages('periaatteet')

  return (
    <div>
      <StarterImage
        desktopImage={starterImages.desktop}
        mobileImage={starterImages.mobile}
        alt="Periaatteet"
      />
      <div className="periaate-container">
        <ToimintaInfo />
        <SectionNavigation title={t('nav.links.principles')} items={[
          { id: 'values-and-safety', label: t('pages.periaatteet.valuesTitle') },
          { id: 'equality', label: t('pages.periaatteet.equalityTitle') },
          { id: 'event-conduct', label: t('pages.periaatteet.eventConduct.title') },
        ]}>
        <div id="values-and-safety"><TurvallisemmanTilanPeriaatteet /></div>
        <div id="equality"><Yhdenvertaisuus /></div>
        <div id="event-conduct"><TapahtumienKayttaytymissannot /></div>
        </SectionNavigation>
      </div>
    </div>
  )
}

export default PeriaatteetPage
