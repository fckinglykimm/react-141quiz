import React from 'react'
import QuestionCard from './components/QuestionCard'
import { questions } from './data/questions'
import './App.css'
import { useState } from 'react'

const App = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const goToNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setIsFinished(true);
    }
  }
  const calculateProgress = ()=>{
    if(isFinished){
      return 100;
    }
    const basedProgress = (currentQuestion / questions.length) * 100;
    const questionProgress = selectedOption ? (1 / questions.length) * 100 : 0;
    return basedProgress + questionProgress;
  }

  const handleAnswer = (option) => {
    if (showFeedback) {
      return;
    }
    setShowFeedback(true);
    setSelectedOption(option);
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  }
  return (
    <div className='App'>
      <div className='logo'>
        <h1>Na skolko ti  141</h1>
        <p>prover sebya</p>
      </div>
      <div className='progress-bar'>
          <div className='progress-fill' style={{width: `${calculateProgress()}%`}}></div>
        </div>
      {!isFinished ? (
        <>
        <QuestionCard
        showFeedback={showFeedback}
        onAnswer={handleAnswer}
        data={questions[currentQuestion]}
        selected={selectedOption} 
        current={currentQuestion} 
        total={questions.length} />
      <div>
        <button className='next-button'
          onClick={goToNext}
          disabled={!showFeedback}
          style={{visibility: showFeedback ? 'visible' : 'hidden'}}>
          {currentQuestion + 1 < questions.length
            ? 'Next Question'
            : 'See Results'}
        </button>
      </div>
      </>
      ):(
        <div className='results-container'>
          <h2>Quiz Finished!</h2>
          
          <p>Your final score is {score} out of {questions.length}.</p>
          <p>{(score / questions.length) >= 0.7 ? 'POzdravlyayu! vi 100% sasahoybist' : 'sasi '}</p>
        </div>
      )}

    </div>
  )
}

export default App