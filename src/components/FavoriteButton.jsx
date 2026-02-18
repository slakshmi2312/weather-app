import { useApp } from '../contexts/AppContext'
import './FavoriteButton.css'

const FavoriteButton = ({ location }) => {
  const { isFavorite, addFavorite, removeFavorite } = useApp()
  const isFav = isFavorite(location)

  const handleToggle = () => {
    if (isFav) {
      removeFavorite(location)
    } else {
      addFavorite(location)
    }
  }

  return (
    <button
      className={`favorite-toggle ${isFav ? 'active' : ''}`}
      onClick={handleToggle}
      title={isFav ? 'Remove from favorites' : 'Add to favorites'}
    >
      {isFav ? '❤️' : '🤍'}
    </button>
  )
}

export default FavoriteButton
