import React from 'react'

const VuodenAlgolaiset = ({ people }) => {
  return (
    <ul className="honour-awards">
      {people.map((person) => (
        <li key={person.year} className="honour-award">
          {person.image && (
            <img src={person.image} alt={person.name} loading="lazy" />
          )}
          <div className="honour-award-caption">
            <span>{person.year}</span>
            <strong>{person.name}</strong>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default VuodenAlgolaiset
