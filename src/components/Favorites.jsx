import { useApp } from '../contexts/AppContext'
import './Favorites.css'

const Favorites = ({ onLocationSelect }) => {
  const { favorites, removeFavorite } = useApp()

  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <p>No favorite locations yet. Add locations to favorites for quick access.</p>
      </div>
    )
  }

  return (
    <div className="favorites-container">
      <h3>Favorite Locations</h3>
      <div className="favorites-list">
        {favorites.map((location, index) => (
          <div key={index} className="favorite-item">
            <button
              className="favorite-button"
              onClick={() => onLocationSelect(location)}
            >
              <span className="favorite-name">{location.name}</span>
              <span className="favorite-country">{location.country}</span>
            </button>
            <button
              className="remove-favorite-button"
              onClick={() => removeFavorite(location)}
              title="Remove from favorites"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Favorites
