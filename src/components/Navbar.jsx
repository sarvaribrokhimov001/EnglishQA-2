"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getUser, logout } from "@/lib/auth";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const username = getUser();

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  const links = [
    { name: "Questions", href: "/questions" },
    { name: "Answers", href: "/answers" },
    { name: "Quiz Mode", href: "/quizmode" }
  ];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="logo">
          <span className="logo-icon"> E </span>
          <span> EnglishQA 2 </span>
        </Link>

        <nav className="nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={ pathname === link.href ? "nav-link active" : "nav-link" }>
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="nav-user">
          <div className="user-info">
            <div className="avatar"> {username?.charAt(0).toUpperCase() || "A"} </div>
            <span> {username || "admin"} </span>
          </div>

          <button onClick={handleLogout} className="logout-button"> Logout </button>
        </div>
      </div>
    </header>
  );
}