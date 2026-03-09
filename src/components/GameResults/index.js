import {Link} from 'react-router-dom'
import Header from '../Header'
import UserContext from '../../context/UserContext'
import './index.css'

const GameResults = props => {
  const report = () => {
    const {history} = props
    history.replace('/game-report')
  }
  return (
    <UserContext.Consumer>
      {value => {
        const {score, userAnswers, resetQuiz} = value
        const total = userAnswers.length
        const percentage = Math.round((score / total) * 100)
        const isWon = percentage >= 60
        return (
          <>
            <Header />
            <div className="lgcon">
              {isWon ? (
                <div className="win-card">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/quiz-game-congrats-trophy-img.png"
                    alt="won"
                    className="result-img"
                  />
                  <h1 className="result-heading">Congrats!</h1>
                  <h1 className="percentage-text">
                    {percentage}% Correctly Answered
                  </h1>
                  <p className="result-msg">Quiz completed successfully.</p>
                </div>
              ) : (
                <div className="lose-card">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/quiz-game-lose-img.png"
                    alt="lose"
                    className="result-img"
                  />
                  <h1 className="result-heading">You lose!</h1>
                  <h1 className="percentage-text">
                    {percentage}% Correctly Answered
                  </h1>
                </div>
              )}
              <p className="attempts-desc">
                You attempted {score} out of {total} questions as correct.
              </p>

              <Link to="/game-report">
                <button type="button" className="report-btn" onClick={report}>
                  Report
                </button>
              </Link>
            </div>
          </>
        )
      }}
    </UserContext.Consumer>
  )
}

export default GameResults
