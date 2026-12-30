
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import GoogleLoginButton from "../components/auth/GoogleLoginButton";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(
          typeof data === "string"
            ? data
            : data.detail || data.message || data.error || "Login failed"
        );
        return;
      }

     router.replace("./components/auth/transition");

    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.loginPage}>
      <div className={styles.loginCard}>

<div className={styles.cardHeader}>
    <div className={styles.logo}>
        <span className={styles.login_logo}>
            <img src="/logo.svg" alt="Linkstagram logo" />
        </span>
    </div>

    <h1>Linkstagram</h1>
    <p>Organize your digital world.</p>
</div>
        <form onSubmit={handleSubmit} className={styles.loginForm}>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <p className={styles.error}>{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={styles.loginButton}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
                <GoogleLoginButton />


        </form>
        

        <div className={styles.cardFooter}>
          <p>
            Don't have an account?
            <Link href="/register"> Create account</Link>
          </p>
        </div>

      </div>
    </main>
  );
}
