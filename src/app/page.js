"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getUser } from "@/lib/auth";
import { englishGrammarQuestions } from "@/data/englishGrammarData";

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState("");

  useEffect(() => {
    setUser(getUser() || "admin");
  }, []);

  const levels = [
    {
      name: "Beginner",
      color: "#22c55e",
      description: "Basic English grammar"
    },
    {
      name: "Elementary",
      color: "#3b82f6",
      description: "Elementary grammar"
    },
    {
      name: "Pre-Intermediate",
      color: "#8b5cf6",
      description: "Developing grammar skills"
    },
    {
      name: "Intermediate",
      color: "#f59e0b",
      description: "Intermediate grammar"
    },
    {
      name: "IELTS",
      color: "#ef4444",
      description: "IELTS grammar practice"
    }
  ];

  return (
    <ProtectedRoute>
    <Navbar />

    <main className="home-page">
      <section className="hero-section">
        <div>
          <span className="hero-badge"> English Grammar Platform </span>
          <h1> Welcome to{" "} <span> EnglishQA 2 </span> </h1>
          <p> Hello, {user}. Practice English grammar, check answers and test your knowledge. </p>

          <div className="hero-buttons">
            <Link href="/questions" className="primary-button"> Browse Questions </Link>
            <Link href="/quizmode" className="secondary-button"> Start Quiz </Link>
          </div>
        </div>

        <div className="hero-stat-card">
          <div className="stat-number"> {englishGrammarQuestions.length} </div>
          <div className="stat-label"> Grammar Questions </div>
          <div className="stat-small"> Across 5 English levels </div>
        </div>
      </section>

      <section className="levels-section">
        <div className="section-heading">
          <h2> Grammar Levels </h2>
          <p> Choose your English grammar level </p>
        </div>

        <div className="level-grid">
          {levels.map((level) => {
            const count = englishGrammarQuestions.filter((q) => q.level === level.name).length;

            return (
              <button key={level.name} className="level-card" onClick={() => router.push(`/questions?level=${encodeURIComponent(level.name)}`)}>
                <div className="level-color" style={{ background: level.color }}> </div>
                <h3> {level.name} </h3>
                <p> {level.description} </p>
                <strong> {count} questions </strong>
              </button>
            );
          })}
        </div>
      </section>

      <section className="quick-actions">
        <Link href="/questions" className="quick-card">
          <span className="quick-icon"> ? </span>
          <div>
            <h3> Questions </h3>
            <p> Browse all grammar questions </p>
          </div>
        </Link>

        <Link href="/answers" className="quick-card">
          <span className="quick-icon"> ✓ </span>
          <div>
            <h3> Answers </h3>
            <p> Check correct answers </p>
          </div>
        </Link>

        <Link href="/quizmode" className="quick-card">
          <span className="quick-icon"> ⏱ </span>
          <div>
            <h3> Quiz Mode </h3>
            <p> Test yourself against the clock </p>
          </div>
        </Link>
      </section>
    </main>
  </ProtectedRoute>
  );
}