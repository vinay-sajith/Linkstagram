
"use client";

import styles from "./page.module.css";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AddResourcePage() {
    const router = useRouter();

    const heroRef = useRef(null);
    const logoRef = useRef(null);
    const composerRef = useRef(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [url, setUrl] = useState("");

    useEffect(() => {
    const hero = heroRef.current;
    const shell = hero?.parentElement;

    if (!hero || !shell) return;

    const trigger = ScrollTrigger.create({
        start: 140,

        onEnter: () => {
            hero.classList.add(styles.compact);
            shell.classList.add(styles.compactShell);
        },

        onLeaveBack: () => {
            hero.classList.remove(styles.compact);
            shell.classList.remove(styles.compactShell);
        },
    });

    return () => {
        trigger.kill();
    };
}, []);

    async function handleSubmit(event) {
        event.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const response = await fetch("/api/resource/ai", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ url }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(
                    data.error ||
                    data.detail ||
                    "Failed to save resource"
                );
                return;
            }

            router.refresh();
            setSuccess("Resource saved and organised successfully!");
            setUrl("");

        } catch (error) {
            setError("Unable to connect to the server.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={styles.heroShell}>
            <section
                ref={heroRef}
                className={styles.hero}
            >
                <h1
                    ref={logoRef}
                    className={styles.logo}
                >
                    <span>linkstagram</span>

                    <div className={styles.logoIcon}>
                        <img
                            src="/logo.svg"
                            alt="Linkstagram logo"
                        />
                    </div>
                </h1>

                <form
                    ref={composerRef}
                    onSubmit={handleSubmit}
                    className={styles.composer}
                >
                    <input
                        type="url"
                        value={url}
                        onChange={(event) =>
                            setUrl(event.target.value)
                        }
                        placeholder="Paste your link here..."
                        required
                        className={styles.urlInput}
                    />

                    <button
                        type="submit"
                        disabled={loading || !url.trim()}
                        className={styles.submitButton}
                        aria-label="Add resource"
                    >
                        {loading ? "..." : (
                            <img
                                className={styles.buttonimg}
                                src="/upward-arrow.svg"
                                alt="Up arrow"
                            />
                        )}
                    </button>
                </form>

                {error && (
                    <p className={styles.error}>{error}</p>
                )}

                {success && (
                    <p className={styles.success}>{success}</p>
                )}
            </section>
        </div>
    );
}
