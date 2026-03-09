import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'
import Home from './components/Home'
import QuizGame from './components/QuizGame'
import GameResults from './components/GameResults'
import GameReport from './components/GameReport'
import Login from './components/Login'
import Notfound from './components/Notfound'
import ProtectedRoute from './components/ProtectedRoute'
import UserContext from './context/UserContext'
import './App.css'

class App extends Component {
  state = {
    score: 0,
    userAnswers: [],
  }

  setScore = newScore => {
    this.setState({score: newScore})
  }

  setUserAnswers = answers => {
    this.setState({userAnswers: answers})
  }

  resetQuiz = () => {
    this.setState({score: 0, userAnswers: []})
  }

  render() {
    const {score, userAnswers} = this.state

    return (
      <UserContext.Provider
        value={{
          score,
          userAnswers,
          setScore: this.setScore,
          setUserAnswers: this.setUserAnswers,
          resetQuiz: this.resetQuiz,
        }}
      >
        <div className="lgc">
          <Switch>
            <Route exact path="/login" component={Login} />
            <ProtectedRoute exact path="/" component={Home} />
            <ProtectedRoute exact path="/quiz-game" component={QuizGame} />
            <ProtectedRoute
              exact
              path="/game-results"
              component={GameResults}
            />
            <ProtectedRoute exact path="/game-report" component={GameReport} />
            <Route path="/not-found" component={Notfound} />
            <Redirect to="/not-found" />
          </Switch>
        </div>
      </UserContext.Provider>
    )
  }
}

export default App
