import React from 'react'
import { Link } from 'react-router-dom'
import { services } from './services'
import ServiceCard from './ServiceCard'

export default function Favorites({ favorites, toggleFavorite }) {
  const saved = services.filter(item => favorites.includes(item.id))

  return <>
    <h1>Servicii favorite</h1>
    {saved.length === 0 && <p>Nu ai servicii favorite. <Link to="/">Vezi catalogul</Link></p>}
    <div className="grid">
      {saved.map(item => (
        <ServiceCard key={item.id} service={item}>
          <button onClick={() => toggleFavorite(item.id)}>Elimină din favorite</button>
        </ServiceCard>
      ))}
    </div>
  </>
}