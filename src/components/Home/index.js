import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = () => (
  <>
    <Header />
    <div className="lgcon">
      <img
        src="https://assets.ccbp.in/frontend/react-js/quiz-game-start-the-quiz-img.png"
        alt="start quiz game"
        className="sqimg"
      />
      <h1 className="sqh">How Many Of These Questions Do You Actually Know?</h1>
      <p className="sqp">
        Test yourself with these easy quiz questions and answers
      </p>
      <Link className="link" to="/quiz-game">
        <button type="button" className="sqb">
          Start Quiz
        </button>
      </Link>
      <div className="warning-info-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/quiz-game-error-img.png"
          alt="warning icon"
          className="warning-icon"
        />
        <p className="warning-text">
          All the progress will be lost, if you reload during the quiz
        </p>
      </div>
    </div>
  </>
)

export default Home
