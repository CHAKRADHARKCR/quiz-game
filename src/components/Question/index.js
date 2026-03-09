import {Component} from 'react'
import Option from '../Option'
import './index.css'

class Question extends Component {
  timer = null

  state = {timer: 15, sop: ''}

  componentDidMount() {
    this.startTimer()
  }

  componentDidUpdate(prevProps) {
    if (prevProps.qno !== this.props.qno) {
      clearInterval(this.timer)
      this.setState({timer: 15, sop: ''}, this.startTimer)
    }
  }

  componentWillUnmount() {
    clearInterval(this.timer)
  }

  startTimer = () => {
    const {next} = this.props

    this.timer = setInterval(() => {
      if (this.state.timer <= 1) {
        clearInterval(this.timer)
        this.setState({timer: 0})
        next()
      } else {
        this.setState(prev => ({timer: prev.timer - 1}))
      }
    }, 1000)
  }

  onSelectOption = option => {
    const {updateSelectedOption} = this.props
    const {sop} = this.state
    if (sop === '') {
      this.setState({sop: option.id})
      clearInterval(this.timer)
      updateSelectedOption(option)
    }
  }

  render() {
    const {qn, total, qno, next} = this.props
    const {timer, sop} = this.state
    const isLastQuestion = qno === total - 1
    const btext = isLastQuestion ? 'Submit' : 'Next Question'

    return (
      <div className="scon" data-testid="questionItem">
        <div className="scont">
          <div className="qnocon">
            <p className="qnp">Question</p>
            <p className="qn">
              {qno + 1}/{total}
            </p>
          </div>
          <p className="timer">{timer}</p>
        </div>
        <div className="sbcont">
          <div className="qcon">
            <p className="question-text">{qn.question_text}</p>
            <ul className="options-list">
              {qn.options.map(option => (
                <Option
                  key={option.id}
                  option={option}
                  co={this.onSelectOption}
                  ot={qn.options_type}
                  sop={sop}
                />
              ))}
            </ul>
          </div>
          <button
            type="button"
            className="next"
            disabled={sop === ''}
            onClick={next}
          >
            {btext}
          </button>
        </div>
      </div>
    )
  }
}

export default Question
