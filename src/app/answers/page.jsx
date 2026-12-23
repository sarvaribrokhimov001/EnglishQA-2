"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import AnswerCard from "@/components/AnswerCard";
import SearchInput from "@/components/SearchInput";
import { englishGrammarQuestions } from "@/data/englishGrammarData";

export default function AnswersPage() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All");
  const levels = ["All", "Beginner", "Elementary", "Pre-Intermediate", "Intermediate", "IELTS"];

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();

    return englishGrammarQuestions.filter((question) => {
      const levelMatch = level === "All" || question.level === level;
      const searchMatch = !query || question.question.toLowerCase().includes(query) || question.category.toLowerCase().includes(query);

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
            <h1> Answers </h1>
            <p> Correct answers and grammar explanations. </p>
          </div>
        </div>

        <div className="filters">
          <SearchInput value={search} onChange={setSearch} placeholder="Search answers..." />

          <div className="level-filters">
            {levels.map((item) => (
              <button key={item} className={ level === item ? "filter-button selected" : "filter-button" } onClick={() => setLevel(item)}> {item} </button>
            ))}
          </div>
        </div>

        <div className="answers-list">
          {filtered.map((question) => (
            <AnswerCard key={question.id} question={question} number={
              englishGrammarQuestions.findIndex((q) => q.id === question.id) + 1
            } />
          ))}
        </div>
      </main>
    </ProtectedRoute>
  );
}