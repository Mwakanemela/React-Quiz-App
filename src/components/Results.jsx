function Results({userAnswers, questions, restartQuiz}) {

    function getScore() {
        var finalScore = 0
        
        userAnswers.forEach((answer, index) => {
            if(answer === questions[index].answer) {
                finalScore++
            }
        })
        return finalScore
    }
    const score = getScore()
    return (
        <div>
            <h2 className="green-color">Quiz Completed!</h2>
            <p>Your Score: {score}/{questions.length}</p>
            <div className="btn-container">
                <button onClick={restartQuiz} className="restart-btn">Restart Quiz</button>
            </div>
        </div>
    )
}

export default Results