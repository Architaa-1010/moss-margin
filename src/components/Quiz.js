import React, { useState } from "react";
import "./Quiz.css";
import Result from "./Result";
import books from "../data/books";   // IMPORTANT

// QUESTIONS (ADVANCED)

const questions = [
  {
    question: "Pick a vibe 📖",
    options: ["Calm & Cozy", "Dark & Intense", "Fun & Light"],
  },
  {
    question: "Choose a setting 🌍",
    options: ["Nature", "City Life", "Fantasy World"],
  },
  {
    question: "Pick a pace ⚡",
    options: ["Slow & Deep", "Balanced", "Fast & Thrilling"],
  },
  {
    question: "Choose a genre ❤️",
    options: ["Romance", "Philosophy", "Adventure"],
  },
  {
    question: "Pick a character type 👤",
    options: ["Strong Female Lead", "Rebel", "Dreamer"],
  },
  {
    question: "What mood do you want? 🌙",
    options: ["Emotional", "Thought-provoking", "Exciting"],
  }
];

function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  // HANDLE ANSWER CLICK

  function handleAnswer(option) {
    const updatedAnswers = [...answers, option];
    setAnswers(updatedAnswers);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      calculateResult(updatedAnswers);
    }
  }

  // SMART MATCHING LOGIC (IMPORTANT PART)

  function calculateResult(ans) {

    let bestMatch = books[0];
    let maxScore = 0;

    books.forEach(book => {
      let score = 0;

      ans.forEach(answer => {
        if (book.match.includes(answer)) {
          score++;
        }
      });

      if (score > maxScore) {
        maxScore = score;
        bestMatch = book;
      }
    });

    setResult(bestMatch);
  }

  // RESTART QUIZ

  function restart() {
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
  }

  return (
    <div className="quiz-container">

      {!result ? (
        <div className="card">

          {/* PROGRESS INDICATOR */}
          <p className="progress">
            Question {currentQ + 1} of {questions.length}
          </p>

          {/* QUESTION */}
          <h2>{questions[currentQ].question}</h2>

          {/* OPTIONS */}
          {questions[currentQ].options.map((opt, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(opt)}
              className="option-btn"
            >
              {opt}
            </button>
          ))}

        </div>
      ) : (
        <Result data={result} restart={restart} />
      )}

    </div>
  );
}

export default Quiz;