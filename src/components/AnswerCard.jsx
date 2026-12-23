"use client";

export default function AnswerCard({ question, number }) {
  const correctOption = question.options[question.correctAnswer];

  return (
    <div className="answer-card">
      <div className="answer-number"> {number} </div>
        <div className="answer-content">
          <h3> {question.question} </h3>

          <div className="answer-result">
            <span className="answer-label"> Correct Answer </span>
            <span className="answer-value"> {String.fromCharCode(65 + question.correctAnswer)}. {correctOption} </span>
          </div>

          <div className="answer-explanation">
            <strong> Explanation: </strong>{" "} {question.explanation}
          </div>
        </div>

        <span className="answer-check"> ✓ </span>
    </div>
  );
}