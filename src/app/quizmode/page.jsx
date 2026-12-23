"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { englishGrammarQuestions } from "@/data/englishGrammarData";

const QUIZ_TIME = 15 * 60;

export default function QuizModePage() {
  const [level, setLevel] = useState("All");
  const [quizStarted, setQuizStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIME);
  const [finished, setFinished] = useState(false);
  const levels = ["All", "Beginner", "Elementary", "Pre-Intermediate", "Intermediate", "IELTS"];

  const quizQuestions = useMemo(() => {
    let data = englishGrammarQuestions;

    if (level !== "All") {
      data = data.filter((q) => q.level === level);
    }
    return data.slice(0, 20);
  }, [level]);

  useEffect(() => {
    if (!quizStarted || finished) {
      return;
    }

    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((time) => time - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [quizStarted, finished, timeLeft]);

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function startQuiz() {
    setCurrent(0);
    setSelected(null);
    setAnswers({});
    setTimeLeft(QUIZ_TIME);
    setFinished(false);
    setQuizStarted(true);
  }

  function selectAnswer(index) {
    if (selected !== null) {
      return;
    }
    setSelected(index);

    setAnswers((previous) => ({
      ...previous,
      [current]: index
    }));
  }

  function nextQuestion() {
    if (current >= quizQuestions.length - 1) {
      setFinished(true);
      return;
    }
    setCurrent((value) => value + 1);
    setSelected(answers[current + 1] !== undefined ? answers[current + 1] : null);
  }

  function calculateScore() {
    return quizQuestions.reduce((score, question, index) => {
      return (score + (answers[index] === question.correctAnswer ? 1 : 0));
    },
      0
    );
  }

  function resetQuiz() {
    setQuizStarted(false);
    setFinished(false);
    setCurrent(0);
    setSelected(null);
    setAnswers({});
    setTimeLeft(QUIZ_TIME);
  }

  if (!quizStarted) {
    return (
      <ProtectedRoute>
        <Navbar />

        <main className="quiz-page">
          <div className="quiz-start-card">
            <div className="quiz-icon"> ⏱ </div>
              <span className="page-kicker"> English Grammar </span>
              <h1> Quiz Mode </h1>
              <p> Test your English grammar knowledge against the clock. </p>

              <div className="quiz-settings">
                <div className="setting">
                  <span> Questions </span>
                  <strong> 20 </strong>
                </div>

                <div className="setting">
                  <span> Time </span>
                  <strong> 15 min </strong>
                </div>

                <div className="setting">
                  <span> Levels </span>
                  <strong> 5 </strong>
                </div>
              </div>

              <div className="quiz-level-select">
                <label> Select Grammar Level </label>
                <select value={level} onChange={(e) => setLevel(e.target.value)}>
                  {levels.map((item) => (
                    <option key={item} value={item}> {item} </option>
                  ))}
                </select>
              </div>

              <button className="primary-button large" onClick={startQuiz}> Start Quiz </button>
            </div>
        </main>
      </ProtectedRoute>
    );
  }

  if (finished) {
    const score = calculateScore();
    const percentage = Math.round((score / quizQuestions.length) * 100);

    return (
      <ProtectedRoute>
        <Navbar />

        <main className="quiz-page">
          <div className="quiz-result-card">
            <div className="result-circle"> {percentage}% </div>
            <span className="page-kicker"> Quiz Completed </span>
            <h1> Great job! </h1>
            <p> You completed the English Grammar Quiz. </p>

            <div className="result-stats">
              <div>
                <strong> {score} </strong>
                <span> Correct </span>
              </div>

              <div>
                <strong> {quizQuestions.length - score} </strong>
                <span> Incorrect </span>
              </div>

              <div>
                <strong> {quizQuestions.length} </strong>
                <span> Total </span>
              </div>
            </div>

            <div className="result-actions">
              <button className="primary-button" onClick={startQuiz}> Try Again </button>
              <button className="secondary-button" onClick={resetQuiz}> Back </button>
            </div>
          </div>
        </main>
      </ProtectedRoute>
    );
  }

  const question = quizQuestions[current];

  return (
    <ProtectedRoute>
      <Navbar />

      <main className="quiz-page">
        <div className="quiz-header">
          <div>
            <span className="page-kicker"> Quiz Mode </span>
            <h1> English Grammar Quiz </h1>
          </div>

          <div className={ timeLeft <= 60 ? "timer danger" : "timer" }> ⏱ {formatTime(timeLeft)} </div>
        </div>

        <div className="quiz-progress">
          <div> Question {current + 1} of{" "} {quizQuestions.length} </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${ ((current + 1) / quizQuestions.length) * 100 }%` }}> </div>
            </div>
          </div>

          <div className="quiz-question-card">
            <div className="quiz-question-meta">
              <span> {question.category} </span>
              <span> {question.level} </span>
            </div>

            <h2> {question.question} </h2>

            <div className="quiz-options">
              {question.options.map((option, index) => {
                let className = "quiz-option";

                if (selected !== null) {
                  if (index === question.correctAnswer) {
                    className += " correct";
                  } else if (index === selected) {
                    className += " wrong";
                  }
                } else if (index === selected) {
                  className += " selected";
                }

                return (
                  <button key={index} className={className} onClick={() => selectAnswer(index)}>
                    <span className="quiz-option-letter"> {String.fromCharCode(65 + index)} </span>
                    <span> {option} </span>
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="quiz-explanation">
                <strong> Explanation: </strong>{" "} {question.explanation}
              </div>
            )}

            <button className="primary-button next-button" disabled={selected === null} onClick={nextQuestion}>
              {current === quizQuestions.length - 1 ? "Finish Quiz" : "Next Question"}
            </button>
          </div>
      </main>
    </ProtectedRoute>
  );
}