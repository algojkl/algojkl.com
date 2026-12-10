import React from 'react'
import { useTranslation } from 'react-i18next'

const TapahtumienKayttaytymissannot = () => {
  const { t } = useTranslation('common')
  const sections = t('pages.periaatteet.eventConduct.sections', {
    returnObjects: true,
  })

  return (
    <section className="event-conduct">
      <h2>{t('pages.periaatteet.eventConduct.title')}</h2>
      {sections.map((section, idx) => (
        <div className="event-conduct-section" key={idx}>
          <h3>{section.title}</h3>
          {(section.paragraphs || section.items) && (
            <div className="event-conduct-content-box">
              {section.paragraphs?.map((paragraph, paragraphIdx) => (
                <p key={paragraphIdx}>{paragraph}</p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {section.subsections?.map((subsection, subsectionIdx) => (
            <div className="event-conduct-content-box" key={subsectionIdx}>
              <h4
                className={
                  /^3\.[123]\b/.test(subsection.title)
                    ? 'event-conduct-numbered-subsection-title'
                    : undefined
                }
              >
                {subsection.title}
              </h4>
              {subsection.paragraphs?.map((paragraph, paragraphIdx) => (
                <p key={paragraphIdx}>{paragraph}</p>
              ))}
              {subsection.items && (
                <ul>
                  {subsection.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{item}</li>
                  ))}
                </ul>
              )}
              {subsection.additionalTitle && (
                <>
                  <h5>{subsection.additionalTitle}</h5>
                  {subsection.additionalParagraphs?.map(
                    (paragraph, paragraphIdx) => (
                      <p key={paragraphIdx}>{paragraph}</p>
                    ),
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      ))}
    </section>
  )
}

export default TapahtumienKayttaytymissannot
