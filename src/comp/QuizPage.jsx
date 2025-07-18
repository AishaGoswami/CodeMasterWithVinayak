import React, { useState, useEffect } from "react";
import quizData from "../data/Question"; // Adjust the path if needed


const QuizPage = ({ language, onQuizEnd }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(300);
  const [showScorePage, setShowScorePage] = useState(false);
  const [isOptionDisabled, setIsOptionDisabled] = useState(false);

  const currentQuestion = quizData[language][currentQuestionIndex];

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          setShowScorePage(true);
          onQuizEnd(score);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const checkAnswer = (option) => {
    setSelectedOption(option);
    setIsOptionDisabled(true);
    if (option === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex + 1 < quizData[language].length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption("");
      setIsOptionDisabled(false);
    } else {
      setShowScorePage(true);
      onQuizEnd(score + (selectedOption === currentQuestion.answer ? 1 : 0));
    }
  };

  const getPerformance = () => {
    const percentage = (score / quizData[language].length) * 100;
    if (percentage >= 90) return "Expert Code";
    if (percentage >= 70) return "Proficient Programmer";
    if (percentage >= 50) return "Keep Practicing";
    return "Time to Study";
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption("");
    setScore(0);
    setTimer(300);
    setShowScorePage(false);
    setIsOptionDisabled(false);
  };

  const formatTime = () => {
    const min = Math.floor(timer / 60);
    const sec = timer % 60;
    return `Time: ${min}:${sec < 10 ? "0" + sec : sec}`;
  };

  if (showScorePage) {
    return (
      <div className="score-page">
        <h2>Quiz Completed!</h2>
        <p>Your Score: {score} / {quizData[language].length}</p>
        <p>{getPerformance()}</p>
        <button onClick={restartQuiz}>Restart Quiz</button>
      </div>
    );
  }

  return (
    <div className="quiz-page">
      <h2>{language.toUpperCase()} Quiz</h2>
      <div className="timer">{formatTime()}</div>
      <div className="question-container">
        <p>{currentQuestion.question}</p>
        <div className="options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => checkAnswer(option)}
              disabled={isOptionDisabled}
              className={
                isOptionDisabled
                  ? option === currentQuestion.answer
                    ? "correct"
                    : option === selectedOption
                    ? "wrong"
                    : ""
                  : ""
              }
            >
              {option}
            </button>
          ))}
        </div>
        <button
          onClick={nextQuestion}
          disabled={!isOptionDisabled}
          className="next-btn"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default QuizPage;
