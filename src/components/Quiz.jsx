import { useState } from "react"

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

    const [selectedOption, setSelectedOption] = useState("None")
    const handleSelectedOption = (option) => {
        setSelectedOption(option)
    }

    return (
        <div>
            <h2>Question 1</h2>
            <p className="question">{questions[0].question}</p>
            {questions[0].options.map((option) =>(
                <button className="option" onClick={() => handleSelectedOption(option)}>{option}</button>
            ))}

            <p>Selected answer: {selectedOption} </p>

            <div className="nav-buttons">
                <button>Previous</button>
                <button>Next</button>
            </div>
        </div>
    )
}

export default Quiz