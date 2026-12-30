
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../login/page.module.css";

export default function RegisterPage() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(
                    typeof data === "string"
                        ? data
                        : data.detail || data.message || "Registration failed"
                );
                return;
            }

            router.push("/login");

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
            <h1>Join Linkstagram</h1>
                    <p>Start organizing your digital world.</p>
                </div>
                

                <form
                    onSubmit={handleSubmit}
                    className={styles.loginForm}
                >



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
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            placeholder="Choose a username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password"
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
                        {loading ? "Creating account..." : "Create Account"}
                    </button>

                </form>

                <div className={styles.cardFooter}>
                    <p>
                        Already have an account?
                        <Link href="/login"> Login</Link>
                    </p>
                </div>

            </div>
        </main>
    );
}
