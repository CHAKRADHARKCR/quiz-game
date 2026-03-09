import './index.css'

const Option = props => {
  const {option, co, ot, sop} = props
  const {id, text, is_correct, image_url} = option

  const isSelected = sop === id
  const hasAnswered = sop !== ''
  const isTrue = is_correct === 'true'

  const onClickOption = () => {
    if (!hasAnswered && co) {
      co(option)
    }
  }
  const correctIcon = (
    <img
      src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
      alt="correct checked circle"
      className="status-icon"
    />
  )

  const incorrectIcon = (
    <img
      src="https://assets.ccbp.in/frontend/react-js/quiz-game-close-circle-img.png"
      alt="incorrect close circle"
      className="status-icon"
    />
  )
  if (ot === 'SINGLE_SELECT') {
    return (
      <li className="single-select-item">
        <input
          type="radio"
          id={id}
          name="quiz-option"
          checked={isSelected}
          onChange={onClickOption}
          disabled={hasAnswered || !co}
          className="radio-input"
        />
        <label htmlFor={id} className="radio-label">
          {text}
        </label>
        {isSelected && isTrue && correctIcon}
        {isSelected && !isTrue && incorrectIcon}
        {!isSelected && hasAnswered && isTrue && correctIcon}
      </li>
    )
  }

  let optionClassName = 'option-button'
  if (isSelected) {
    optionClassName += isTrue ? ' correct-option' : ' wrong-option'
  } else if (hasAnswered && isTrue) {
    optionClassName += ' correct-option'
  }

  return (
    <li className="option-list-item">
      <button
        type="button"
        className={optionClassName}
        onClick={onClickOption}
        disabled={hasAnswered || !co}
      >
        {ot === 'IMAGE' ? (
          <img src={image_url} alt={text} className="option-image" />
        ) : (
          <span className="option-text">{text}</span>
        )}
        {isSelected && isTrue && correctIcon}
        {isSelected && !isTrue && incorrectIcon}
        {!isSelected && hasAnswered && isTrue && correctIcon}
      </button>
    </li>
  )
}

export default Option
