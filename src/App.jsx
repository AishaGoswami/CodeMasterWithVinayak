import React, { useState } from 'react';
import HomePage from './comp/HomePage';
import QuizPage from './comp/QuizPage';
import QuizPageCss from './comp/QuizPageCss.css';
import ScorePage from './comp/ScorePage';
import './assets/style.css';

const App = () => {
  const [stage, setStage] = useState('home');
  const [language, setLanguage] = useState('c');
  const [finalScore, setFinalScore] = useState(0);

  const startQuiz = () => setStage('quiz');
  const finishQuiz = (score) => {
    setFinalScore(score);
    setStage('score');
  };
  const restart = () => setStage('home');

  return (
    <div className="container">
      {stage === 'home' && <HomePage onStart={startQuiz} language={language} setLanguage={setLanguage} />}
      {stage === 'quiz' && <QuizPage language={language} onFinish={finishQuiz} />}
      {stage === 'score' && <ScorePage score={finalScore} total={10} restart={restart} />}
    </div>
  );
};

export default App;
