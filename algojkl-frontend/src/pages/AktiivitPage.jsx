import React from 'react'
import { useTranslation } from 'react-i18next'
import StarterImage from '../common/StarterImage'
import SectionNavigation from '../common/SectionNavigation'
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

const AktiiviPage = () => {
  const { t } = useTranslation('common')
  const starterImages = usePageStarterImages('aktiivit')
  const { data, isLoading, error } = useContentfulData()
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

        <SectionNavigation title={t('pages.aktiivit.title')} items={[
          ...committeeGroups.map((committee, index) => ({
            id: `committee-${index + 1}`,
            label: committee.title,
          })),
          ...(ungrouped.length > 0
            ? [{ id: 'other-staff', label: t('pages.aktiivit.otherStaffTitle') }]
            : []),
          { id: 'get-involved', label: t('pages.aktiivit.interestedTitle') },
        ]}>
        <div className="aktiivi-pestit">
          <section className="aktiivi-section aktiivi-officer-section">
            <h2>{t('pages.aktiivit.committeesTitle')}</h2>
            {isLoading && <p>{t('pages.hallitus.loading')}</p>}
            {error && <p role="alert">{t('pages.hallitus.error')}</p>}
            <ul className="aktiivi-role-list">
              {committeeGroups.map((committee, idx) => (
                <li key={idx} id={`committee-${idx + 1}`}>
                  <strong>{committee.title}</strong>
                  {committee.lead && (
                    <p>
                      <strong>{t('pages.aktiivit.committeeLead')}:</strong>{' '}
                      {committee.lead}
                    </p>
                  )}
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
              <div className="aktiivi-ungrouped-staff" id="other-staff">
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

        <div className="aktiivi-consent" id="get-involved">
          <h3>{t('pages.aktiivit.interestedTitle')}</h3>
          <p>{t('pages.aktiivit.interestedDescription')}</p>
          <a className="aktiivit-button" href="https://forms.gle/iwLcCpC3bscAhbhN8">
            {t('pages.aktiivit.applyButton')}
          </a>
        </div>
        </SectionNavigation>
      </div>
    </div>
  )
}

export default AktiiviPage
