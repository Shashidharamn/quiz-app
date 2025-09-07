import { useState, useEffect } from "react";
import "./App.css";
import quizData from "./quizData";
import Question from "./components/Question";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0); // index of current question
  const [score, setScore] = useState(0); // user's score
  const [showResult, setShowResult] = useState(false); // toggle result screen
  const [feedback, setFeedback] = useState(""); // feedback message
  const [timeLeft, setTimeLeft] = useState(10); // 10 seconds per question

  // Timer logic
  useEffect(() => {
    if (showResult) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    if (timeLeft === 0) {
      handleAnswer(""); // skip if time runs out
    }

    return () => clearInterval(timer);
  }, [timeLeft, showResult]);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === quizData[currentQuestion].answer) {
      setScore(score + 1);
      setFeedback("Correct ✅");
    } else {
      setFeedback("Wrong ❌");
    }

    // Move to next question after 1 second
    setTimeout(() => {
      setFeedback(""); // reset feedback
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < quizData.length) {
        setCurrentQuestion(nextQuestion);
        setTimeLeft(10); // reset timer
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  return (
    <div className="App">
      <h1>Quiz App</h1>

      {showResult ? (
        <div>
          <h2>Result</h2>
          <p>
            You scored {score} out of {quizData.length}
          </p>
          <button
            onClick={() => {
              setScore(0);
              setCurrentQuestion(0);
              setShowResult(false);
              setTimeLeft(10);
            }}
          >
            Restart Quiz 🔄
          </button>
        </div>
      ) : (
        <>
          {/* Timer */}
          <p>Time left: {timeLeft}s</p>

          {/* Progress Bar */}
          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
            ></div>
          </div>

          {/* Question Component */}
          <Question
            question={quizData[currentQuestion].question}
            options={quizData[currentQuestion].options}
            handleAnswer={handleAnswer}
          />

          {/* Feedback */}
          {feedback && <p>{feedback}</p>}
        </>
      )}
    </div>
  );
}

export default App;
