import { useState } from "react"
import Results from "./Results"

function Quiz() {

    const questions = [
        {
            question: "What is the capital city of Malawi?",
            options: ["Zomba", "Lilongwe", "Blantyre", "Mzuzu"],
            answer: "Lilongwe"
        },
        {
            question: "Which language can be used for web app development?",
            options: ["PHP", "Python", "JavaScript", "All"],
            answer: "All"
        },
        {
            question: "What does JSX stand for?",
            options: ["JavaScript XML", "Java Syntax eXtension", "Just a Simple eXample", "None of the above"],
            answer: "JavaScript XML"
        },
    ]


    const initialAnswers = []
    const [userAnswers, setUserAnswers] = useState(initialAnswers)
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [isQuizComplete, setIsQuizComplete] = useState(false)

    const selectedAnswer = userAnswers[currentQuestion]
    const handleSelectedOption = (option) => {
        //copy user answers to new user answers
        const newUserAnswer = [...userAnswers]
        newUserAnswer[currentQuestion] = option

        setUserAnswers(newUserAnswer)
    }

    const goToNextQuestion = () => {
        if(currentQuestion === questions.length - 1) {
            setIsQuizComplete(true)
        }else {
            setCurrentQuestion(currentQuestion => currentQuestion + 1)
        }
    }

    const goToPreviousQuestion = () => {
        if(currentQuestion > 0) {
            setCurrentQuestion(currentQuestion => currentQuestion - 1)
        }
    }

    function restartQuiz() {
        setUserAnswers(initialAnswers)
        setCurrentQuestion(0)
        setIsQuizComplete(false)
    }

    if(isQuizComplete) {
        return <Results userAnswers={userAnswers} questions={questions} restartQuiz={restartQuiz} />
    }
    return (
        <div>
            <h2>Question {currentQuestion + 1 }</h2>
            <p className="question">{questions[currentQuestion].question}</p>
            {questions[currentQuestion].options.map((option, index) =>(
                <button key={index} className={"option" + (selectedAnswer === option ? " selected" : "")} onClick={() => handleSelectedOption(option)}>{option}</button>
            ))}

            <div className="nav-buttons">
                <button onClick={goToPreviousQuestion} disabled={currentQuestion === 0} className={currentQuestion === 0 ? "disabled-button" : "active-button"}>Previous</button>
                <button onClick={goToNextQuestion} disabled={!selectedAnswer } className={!selectedAnswer ? "disabled-button" : "active-button"}>{currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next"}</button>
            </div>
        </div>
    )
}

export default Quiz