import React from 'react'

const UserContext = React.createContext({
  score: 0,
  userAnswers: [],
  setScore: () => {},
  setUserAnswers: () => {},
  resetQuiz: () => {},
})

export default UserContext
