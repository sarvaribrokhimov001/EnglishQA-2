"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import QuestionCard from "@/components/QuestionCard";
import SearchInput from "@/components/SearchInput";
import { englishGrammarQuestions } from "@/data/englishGrammarData";

function QuestionsContent() {
  const searchParams = useSearchParams();
  const initialLevel = searchParams.get("level") || "All";
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState(initialLevel);
  const levels = ["All", "Beginner", "Elementary", "Pre-Intermediate", "Intermediate", "IELTS"];

  const filteredQuestions = useMemo(() => {
    const query = search.toLowerCase().trim();

    return englishGrammarQuestions.filter((question) => {
      const levelMatch = level === "All" || question.level === level;
      const searchMatch = !query || question.question.toLowerCase().includes(query) || question.category.toLowerCase().includes(query) ||
        question.options.some((option) => option.toLowerCase().includes(query));

        return levelMatch && searchMatch;
    });
  }, [search, level]);

  return (
    <ProtectedRoute>
      <Navbar />

      <main className="content-page">
        <div className="page-header">
          <div>
            <span className="page-kicker"> English Grammar </span>
            <h1> Questions </h1>
            <p> Practice English grammar questions by level. </p>
          </div>

          <div className="question-total">
            <strong> {englishGrammarQuestions.length} </strong>
            <span> Total Questions </span>
          </div>
        </div>

        <div className="filters">
          <SearchInput value={search} onChange={setSearch} placeholder="Search grammar questions..." />

          <div className="level-filters">
            {levels.map((item) => (
              <button onClick={() => setLevel(item)} key={item} className={ level === item ? "filter-button selected" : "filter-button" }> {item} </button>
            ))}
          </div>
        </div>

        <div className="result-info">
          Showing{" "} <strong> {filteredQuestions.length} </strong>{" "} questions
        </div>

        <div className="questions-grid">
          {filteredQuestions.map((question) => (
            <QuestionCard key={question.id} question={question} number={
              englishGrammarQuestions.findIndex((q) => q.id === question.id) + 1
            } />
          ))}
        </div>

        {filteredQuestions.length === 0 && (
          <div className="empty-state">
            <div> ? </div>
            <h2> No questions found ! </h2>
            <p> Try another search or select another level. </p>
          </div>
        )}
      </main>
    </ProtectedRoute>
  );
}
export default function QuestionsPage() {
  return (
    <Suspense fallback={<div> Loading questions.... </div>}>
      <QuestionsContent />
    </Suspense>
  );
}