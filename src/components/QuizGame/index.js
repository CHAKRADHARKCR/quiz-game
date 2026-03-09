import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import Question from '../Question'
import UserContext from '../../context/UserContext'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class QuizGame extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    questionsData: [],
    currentQuestionIndex: 0,
    currentSelectedOption: null,
  }

  componentDidMount() {
    this.getQuestions()
  }

  getQuestions = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const url = 'https://apis.ccbp.in/assess/questions'
    const response = await fetch(url)
    if (response.ok) {
      const data = await response.json()
      this.setState({
        questionsData: data.questions,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  updateSelectedOption = option => {
    this.setState({currentSelectedOption: option})
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#263868" height={50} width={50} />
    </div>
  )

  renderFailureView = () => (
    <div className="lgcon">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-assess-failure-img.png"
        alt="failure view"
      />
      <h1>Something went Wrong</h1>
      <p>Our Servers are busy please try again</p>
      <button type="button" onClick={this.getQuestions}>
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => (
    <UserContext.Consumer>
      {value => {
        const {
          questionsData,
          currentQuestionIndex,
          currentSelectedOption,
        } = this.state
        const {setScore, setUserAnswers, score, userAnswers} = value

        const currentQuestion = questionsData[currentQuestionIndex]
        const totalQuestions = questionsData.length

        const onClickNext = () => {
          const isCorrect = currentSelectedOption
            ? currentSelectedOption.is_correct === 'true' ||
              currentSelectedOption.is_correct === true
            : false

          const isUnattempted = currentSelectedOption === null

          const currentAnswer = {
            ...currentQuestion,
            selectedOptionText: currentSelectedOption
              ? currentSelectedOption.text
              : '',
            isCorrect,
            isUnattempted,
            correctOptionText: currentQuestion.options.find(
              each => each.is_correct === 'true' || each.is_correct === true,
            ).text,
          }

          if (isCorrect) setScore(score + 1)
          setUserAnswers([...userAnswers, currentAnswer])

          if (currentQuestionIndex < totalQuestions - 1) {
            this.setState(prevState => ({
              currentQuestionIndex: prevState.currentQuestionIndex + 1,
              currentSelectedOption: null,
            }))
          } else {
            this.props.history.replace('/game-results')
          }
        }

        return (
          <Question
            qn={currentQuestion}
            total={totalQuestions}
            qno={currentQuestionIndex}
            next={onClickNext}
            updateSelectedOption={this.updateSelectedOption}
            updateUnattempted={() => {}}
          />
        )
      }}
    </UserContext.Consumer>
  )

  render() {
    const {apiStatus} = this.state
    return (
      <>
        <Header />
        {(() => {
          switch (apiStatus) {
            case apiStatusConstants.inProgress:
              return this.renderLoadingView()
            case apiStatusConstants.success:
              return this.renderSuccessView()
            case apiStatusConstants.failure:
              return this.renderFailureView()
            default:
              return null
          }
        })()}
      </>
    )
  }
}

export default QuizGame
