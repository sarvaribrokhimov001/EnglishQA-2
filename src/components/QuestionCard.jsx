"use client";

export default function QuestionCard({ question, number, showAnswer = false }) {
  return (
    <div className="question-card">
      <div className="question-card-top">
        <span className="question-number"> Question {number} </span>
        <span className={`level-badge ${question.level.toLowerCase().replace("-", "")}`}> {question.level} </span>
      </div>

      <h3 className="question-title"> {question.question} </h3>

      <div className="options-list">
        {question.options.map((option, index) => {
          const isCorrect = showAnswer && index === question.correctAnswer;

          return (
            <div key={index} className={ isCorrect ? "option correct-option" : "option" }>
              <span className="option-letter"> {String.fromCharCode(65 + index)} </span>
              <span> {option} </span>

              {isCorrect && (
                <span className="correct-mark"> ✓ </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="question-footer">
        <span> {question.category} </span>

        {showAnswer && (
          <span className="answer-text"> Correct answer:{" "} {String.fromCharCode(65 + question.correctAnswer)} </span>
        )}
      </div>
    </div>
  );
}