import React from 'react'
import './QuestionCard.css'

export const QuestionCard = ({ data, onAnswer, showFeedback, selected, current, total }) => {
    const { question, options, answer } = data;
    const getButtonStyle = (option)=>{
        if(!showFeedback){
            return {};
        }
        if(option === answer){
            return {backgroundColor: 'green', color: 'white'};
        }
        if(option === selected){
            return {backgroundColor: 'red', color: 'white'};
        }
    }
    return (
        <div className='quiz-container'>
            <h2>{question}</h2>
            <p className='question-count'>Question {current + 1} of {total}</p>
            <div className='options-container'>
                {
                    options.map((option, index) => {
                        return <button 
                         key={index}
                         className='option-button'
                         onClick={()=>onAnswer(option)}
                         disabled={showFeedback}
                         style={getButtonStyle(option)}
                         >{option}</button>
                    })
                }
            </div>
        </div>
    );
};

export default QuestionCard