const ScorePage = ({ score, total, restart }) => {
  const percentage = (score / total) * 100;
  return (
    <div id="score-page">
      <h2>Your Score: {score}</h2>
      <p>
        {percentage >= 80
          ? 'Excellent!'
          : percentage >= 60
          ? 'Good!'
          : 'Keep Practicing!'}
      </p>
      <button onClick={restart}>Restart</button>
    </div>
  );
};

export default ScorePage;
