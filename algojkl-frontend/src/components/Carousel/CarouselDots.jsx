import React from 'react'
import { useTranslation } from 'react-i18next'

/**
 * CarouselDots
 *
 * Karusellin navigointipisteet.
 */
const CarouselDots = ({ photos, currentIndex, goToSlide }) => {
  const { t } = useTranslation('common')

  return (
    <div className="carousel-dots">
      {photos.map((_, index) => (
        <button
          key={index}
          type="button"
          className={`dot ${index === currentIndex ? 'active' : ''}`}
          aria-label={t('a11y.goToSlide', { number: index + 1 })}
          aria-current={index === currentIndex ? 'true' : undefined}
          onClick={() => goToSlide(index)}
        />
      ))}
    </div>
  )
}

export default CarouselDots
