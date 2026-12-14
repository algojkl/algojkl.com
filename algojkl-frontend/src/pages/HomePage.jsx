import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Carousel from '../components/Carousel/carousel.jsx'
import EventCards from '../components/Events/EventCards.jsx'
import DiamondLogos from '../components/diamondLogos.jsx'
import { IoDiamondSharp } from 'react-icons/io5'
import Typewriter from '../components/Typewriter.jsx'

/**
 * HomePage-komponentti
 * Tämä komponentti renderöi etusivun sisällön, joka sisältää:
 * 1. Carousel-komponentin pääbannerin ja kuvien selaamiseen.
 * 2. Lyhyen esittelytekstin Algo ry:stä.
 * 3. Tapahtumat-osio, jossa renderöidään tulevat tapahtumat EventCards-komponentilla.
 * 4. Timanttikumppanit-osio, joka sisältää:
 *    - IoDiamondSharp-ikonit otsikon molemmin puolin.
 *    - DiamondLogos-komponentin, joka renderöi timanttikumppaneiden logot.
 */

const HomePage = () => {
  const { t } = useTranslation('common')

  return (
    <div className="home-page">
      <Carousel />
      <div className="container">
        <div className="container-info home-intro">
          <div className="home-intro-copy">
            <p className="terminal">
              <span className="terminal-prompt">AlgoWeb$</span>: cat Algo.ry
            </p>
            <Typewriter text={t('pages.home.introText')} prefix="$ " />
          </div>
          <nav className="home-commands" aria-labelledby="home-commands-title">
            <h2 id="home-commands-title">{t('pages.home.commands.title')}</h2>
            <p className="home-commands-hint">{t('pages.home.commands.hint')}</p>
            <ul className="home-commands-list">
              <li>
                <Link to="/tapahtumat">
                  <span className="home-command-name"><span aria-hidden="true">$ </span>{t('pages.home.commands.events')}</span>
                  <span className="home-command-description">{t('pages.home.commands.eventsDescription')}</span>
                  <span className="home-command-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/aktiivit">
                  <span className="home-command-name"><span aria-hidden="true">$ </span>{t('pages.home.commands.guild')}</span>
                  <span className="home-command-description">{t('pages.home.commands.guildDescription')}</span>
                  <span className="home-command-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <a href="https://kide.app/memberships/2a49d555-1856-4ad7-bac6-b1838e7481fc" target="_blank" rel="noopener noreferrer">
                  <span className="home-command-name"><span aria-hidden="true">$ </span>{t('pages.home.commands.join')}</span>
                  <span className="home-command-description">{t('pages.home.commands.joinDescription')} {t('pages.home.commands.newTab')}</span>
                  <span className="home-command-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <section className="events">
          <h2>{t('pages.home.upcomingEvents')}</h2>
          <EventCards />
        </section>

        <section className="home-partners">
          <div className="diamond-partners">
            <IoDiamondSharp aria-hidden="true" />
            <h2>{t('pages.home.diamondPartners')}</h2>
            <IoDiamondSharp aria-hidden="true" />
          </div>
          <DiamondLogos />
        </section>
      </div>
    </div>
  )
}
export default HomePage
