import Header from '../Header'
import Roption from '../Roption'
import UserContext from '../../context/UserContext'
import './index.css'

const GameReport = () => (
  <UserContext.Consumer>
    {value => {
      const {userAnswers, score} = value
      const total = userAnswers.length
      const unattemptedList = userAnswers.filter(each => each.isUnattempted)
      const unattemptedCount = unattemptedList.length
      const incorrectCount = total - score - unattemptedCount

      return (
        <>
          <Header />
          <div className="report-bg-container uql">
            <div className="summ">
              <p className="attem">
                {score}/{total}
              </p>
              <div className="report-summary-card">
                <div className="summary">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/quiz-game-right-check-img.png"
                    alt="correct answer icon"
                    className="status-icon-sum"
                  />
                  <p className="summary-item-text">{score} Correct answers</p>
                </div>
                <div className="summary">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/quiz-game-wrong-check-img.png"
                    alt="incorrect answer icon"
                    className="status-icon-sum"
                  />
                  <p className="summary-item-text">
                    {incorrectCount} Incorrect answers
                  </p>
                </div>
                <div className="summary">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/quiz-game-un-answered-img.png"
                    alt="unattempted icon"
                    className="status-icon-sum"
                  />
                  <p className="summary-item-text">
                    {unattemptedCount} Unattempted
                  </p>
                </div>
              </div>
            </div>
            {unattemptedCount === 0 ? (
              <h1 className="all-attempted-heading">
                Attempted all the questions
              </h1>
            ) : (
              <div className="unattempted-questions-section">
                <h1 className="unattempted-heading">Unattempted Questions</h1>
                <ul className="unattempted-questions-list">
                  {unattemptedList.map(each => (
                    <li
                      key={each.id}
                      className="report-question-item"
                      data-testid="questionItem"
                    >
                      <p className="report-question-text">
                        {each.question_text}
                      </p>
                      <ul
                        className={`options-list ${each.options_type.toLowerCase()}`}
                      >
                        {each.options.map(option => {
                          const isTrue = String(option.is_correct) === 'true'

                          // --- Render Single Select (Radio) ---
                          if (each.options_type === 'SINGLE_SELECT') {
                            return (
                              <li
                                key={option.id}
                                className="single-select-item"
                              >
                                <input
                                  type="radio"
                                  id={option.id}
                                  name={`report-option-${each.id}`}
                                  checked={isTrue}
                                  readOnly
                                  className="radio-input"
                                />
                                <label
                                  htmlFor={option.id}
                                  className="radio-label"
                                >
                                  {option.text}
                                </label>
                                {isTrue && (
                                  <img
                                    src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
                                    alt="correct checked circle"
                                    className="status-icon"
                                  />
                                )}
                              </li>
                            )
                          }

                          // --- Render Default & Image (Button) ---
                          return (
                            <li key={option.id} className="option-list-item">
                              <button
                                type="button"
                                className={`option-button ${
                                  isTrue ? 'correct-option' : ''
                                }`}
                                disabled
                              >
                                {each.options_type === 'IMAGE' ? (
                                  <img
                                    src={option.image_url}
                                    alt={option.text}
                                    className="option-image"
                                  />
                                ) : (
                                  <span className="option-text">
                                    {option.text}
                                  </span>
                                )}
                                {isTrue && (
                                  <img
                                    src="https://assets.ccbp.in/frontend/react-js/quiz-game-check-circle-img.png"
                                    alt="correct checked circle"
                                    className="status-icon"
                                  />
                                )}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )
    }}
  </UserContext.Consumer>
)

export default GameReport
