"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = isAuthenticated();

    if (!token) {
      router.replace("/login");
      return;
    }
    setAuthorized(true);
    setChecking(false);
  }, [router]);

  if (checking) {
    return (
      <div className="page-loader">
        <div className="loader"></div>
        <p> Checking authentication... </p>
      </div>
    );
  }

  if (!authorized) {
    return null;
  }
  return children;
}