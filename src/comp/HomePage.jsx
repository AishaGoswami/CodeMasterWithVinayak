// src/components/HomePage.jsx
import React from 'react';

const HomePage = ({ onStart, language, setLanguage }) => {
  return (
    <div id="home-page">
      <h1>Welcome to Code Master with Vinayak</h1>
      <button className="start-btn" onClick={onStart}>Start</button>
      <div>
        <label htmlFor="language-select">Choose Language:</label>
        <select
          id="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="c">C</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
          <option value="python">Python</option>
        </select>
      </div>
    </div>
  );
};

export default HomePage;
