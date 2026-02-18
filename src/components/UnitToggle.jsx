import { useApp } from '../contexts/AppContext'
import './UnitToggle.css'

const UnitToggle = () => {
  const { units, setUnits } = useApp()

  return (
    <div className="unit-toggle">
      <label className="unit-label">Units:</label>
      <div className="unit-buttons">
        <button
          className={`unit-button ${units === 'm' ? 'active' : ''}`}
          onClick={() => setUnits('m')}
        >
          Metric (°C)
        </button>
        <button
          className={`unit-button ${units === 'f' ? 'active' : ''}`}
          onClick={() => setUnits('f')}
        >
          Imperial (°F)
        </button>
      </div>
    </div>
  )
}

export default UnitToggle
