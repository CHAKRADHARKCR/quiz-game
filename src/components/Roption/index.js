import './index.css'

const Roption = props => {
  const {option, ot} = props
  const {id, text, is_correct, image_url} = option

  // Logic to handle both boolean and string "true" from your data
  const isTrue = String(is_correct) === 'true'

  const correctIcon = (
    <img
      src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
      alt="correct checked circle"
      className="status-icon"
    />
  )

  if (ot === 'SINGLE_SELECT') {
    return (
      <li className="single-select-item">
        <input
          type="radio"
          id={id}
          checked={isTrue}
          readOnly
          className="radio-input"
        />
        <label htmlFor={id} className="radio-label">
          {text}
        </label>
        {isTrue && correctIcon}
      </li>
    )
  }

  return (
    <li className="option-list-item">
      <button
        type="button"
        className={`option-button ${isTrue ? 'correct-option' : ''}`}
        disabled
      >
        {ot === 'IMAGE' ? (
          <img src={image_url} alt={text} className="option-image" />
        ) : (
          <span className="option-text">{text}</span>
        )}
        {isTrue && correctIcon}
      </button>
    </li>
  )
}

export default Roption
