import React from 'react'
import { useTranslation } from 'react-i18next'
import StarterImage from '../common/StarterImage'
import { aktiivimerkit } from '../PageData/aktiivitData'
import Toimari from '../components/toimari/Toimari'
import usePageStarterImages from '../hooks/usePageStarterImages'
import { useContentfulData } from '../services/useContentfulData'

const committeeMatchers = [
  {
    committeeIndex: 1,
    keywords: [
      'webmaster',
      'graaf',
      'valokuva',
      'kiltatuote',
      'some',
      'tiktok',
      'instagram',
      'viestinta',
      'netti',
      'media',
    ],
  },
  {
    committeeIndex: 2,
    keywords: ['liikunta', 'kulttuur', 'ymparisto', 'kattila', 'hyvinvointi'],
  },
  {
    committeeIndex: 3,
    keywords: ['yritys', 'excursio', 'jasenetu'],
  },
  {
    committeeIndex: 4,
    keywords: ['kopo', 'koulutuspoliitt'],
  },
  {
    committeeIndex: 5,
    keywords: ['hairinta'],
  },
  {
    committeeIndex: 6,
    keywords: ['vuju', 'vuosijuhla', 'sillis', 'juhla'],
  },
  {
    committeeIndex: 7,
    keywords: ['ansio', 'merkki'],
  },
  { committeeIndex: 0, keywords: ['tapahtuma', 'kaste'] },
]

const normalizeRole = (role) =>
  (role || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

const groupToimarit = (toimarit, committees) => {
  const groups = committees.map((committee) => ({
    ...committee,
    members: [],
  }))
  const ungrouped = []

  toimarit.forEach((member) => {
    const role = normalizeRole(member.pesti)
    const match = committeeMatchers.find(({ keywords }) =>
      keywords.some((keyword) => role.includes(keyword)),
    )
    const group = match && groups[match.committeeIndex]

    if (group) {
      group.members.push(member)
    } else {
      ungrouped.push(member)
    }
  })

  const sortByRole = (a, b) =>
    (a.pesti || '').localeCompare(b.pesti || '', 'fi') ||
    (a.nimi || '').localeCompare(b.nimi || '', 'fi')

  groups.forEach((group) => group.members.sort(sortByRole))
  ungrouped.sort(sortByRole)

  return { groups, ungrouped }
}

/**
 * AktiiviPage-komponentti
 * Tämä komponentti esittelee Algon aktiivitiimit ja toimihenkilötoimikunnat.
 * Se sisältää seuraavat osiot:
 * 1. Aloituskuva (StarterImage) eri laitteille
 * 2. Johdanto toimihenkilöihin
 * 3. Aktiivitiimit, muut aktiiviroolit ja toimihenkilötoimikunnat
 * 4. Hakeutumiskutsu toimihenkilöksi
 * 5. Aktiivimerkit
 *
 * Käytetyt luokat:
 * - aktiivi: koko sivun container
 * - aktiivi-container: pääsisältöalue
 * - aktiivi-start: johdantoaktiivit-osio
 * - aktiivi-pestit: aktiivien pestit-osio
 * - aktiivi-consent: hakeutumiskutsu-osio
 * - aktiivi-container-merkit: aktiivimerkkejä esittelevä osio
 *
 * Data tuodaan PageData/aktiivitData.js -tiedostosta.
 * Jos tarvitsee muokata esim. tiimien tietoja tai aktiivimerkkejä,
 * se onnistuu muokkaamalla kyseistä tiedostoa.
 */
const AktiiviPage = () => {
  const { t } = useTranslation('common')
  const starterImages = usePageStarterImages('aktiivit')
  const { data, isLoading, error } = useContentfulData()
  const teams = t('pages.aktiivit.teams', { returnObjects: true })
  const otherRoles = t('pages.aktiivit.other', { returnObjects: true })
  const committees = t('pages.aktiivit.committees', { returnObjects: true })

  const { groups: committeeGroups, ungrouped } = groupToimarit(
    data?.toimarit ?? [],
    committees,
  )

  return (
    <div className="aktiivi">
      <StarterImage
        desktopImage={starterImages.desktop}
        mobileImage={starterImages.mobile}
        alt={t('pages.aktiivit.alt')}
      />
      <div className="aktiivi-container">
        <div className="aktiivi-start">
          <h1>{t('pages.aktiivit.title')}</h1>
          <p>{t('pages.aktiivit.description')}</p>
        </div>

        <div className="aktiivi-pestit">
          <section className="aktiivi-section">
            <h2>{t('pages.aktiivit.teamsTitle')}</h2>
            <ul className="aktiivi-role-list">
              {teams.map((tiimi, idx) => (
                <li key={idx}>
                  <strong>{tiimi.title}</strong>
                  <ul>
                    {tiimi.tasks.map((task, i) => (
                      <li key={i}>
                        {task.title}
                        {task.subTasks && (
                          <ul>
                            {task.subTasks.map((st, j) => (
                              <li key={j}>{st}</li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                    {tiimi.responsibles?.map((v, k) => (
                      <li key={k}>
                        {v.href ? <a href={v.href}>{v.nimi}</a> : v.nimi}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section className="aktiivi-section">
            <h2>{t('pages.aktiivit.otherTitle')}</h2>
            <ul className="aktiivi-role-list">
              {otherRoles.map((role, idx) => (
                <li key={idx}>
                  <strong>{role.title}</strong>
                  {role.subTasks && (
                    <ul>
                      {role.subTasks.map((task, taskIdx) => (
                        <li key={taskIdx}>{task}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="aktiivi-section aktiivi-officer-section">
            <h2>{t('pages.aktiivit.committeesTitle')}</h2>
            {isLoading && <p>{t('pages.hallitus.loading')}</p>}
            {error && <p role="alert">{t('pages.hallitus.error')}</p>}
            <ul className="aktiivi-role-list">
              {committeeGroups.map((committee, idx) => (
                <li key={idx}>
                  <strong>{committee.title}</strong>
                  <p>{committee.description}</p>
                  {committee.roles && (
                    <ul>
                      {committee.roles.map((role, roleIdx) => (
                        <li key={roleIdx}>{role}</li>
                      ))}
                    </ul>
                  )}
                  {committee.members.length > 0 && (
                    <div className="toimarit-grid">
                      {committee.members.map((member) => (
                        <Toimari key={member.id} member={member} />
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
            {ungrouped.length > 0 && (
              <div className="aktiivi-ungrouped-staff">
                <h3>{t('pages.aktiivit.otherStaffTitle')}</h3>
                <div className="toimarit-grid">
                  {ungrouped.map((member) => (
                    <Toimari key={member.id} member={member} />
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
        <br />

        <div className="aktiivi-consent">
          <h3>{t('pages.aktiivit.interestedTitle')}</h3>
          <p>{t('pages.aktiivit.interestedDescription')}</p>
          <button className="aktiivit-button">
            <a href="https://forms.gle/iwLcCpC3bscAhbhN8">
              {t('pages.aktiivit.applyButton')}
            </a>
          </button>
        </div>

        <div className="aktiivi-container-merkit">
          <h2>{t('pages.aktiivit.badgesTitle')}</h2>
          <div className="aktiivit-container-merkit-background">
            {aktiivimerkit.map((src, idx) => (
              <img key={idx} src={src} alt={`aktiivi_${idx}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AktiiviPage
