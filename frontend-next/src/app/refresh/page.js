
"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./RefreshPage.module.css";
import ParticleLogo from "../components/ParticleLogo";

export default function RefreshPage() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const returnTo = searchParams.get("returnTo") || "/";

    useEffect(() => {
        async function refreshSession() {
            try {
                const response = await fetch("/api/refresh", {
                    method: "POST",
                });

                if (response.ok) {
                    window.location.replace(returnTo);
                } else {
                    router.replace("/login");
                }
            } catch (error) {
                console.error("Refresh failed:", error);
                router.replace("/login");
            }
        }

        refreshSession();
    }, [returnTo, router]);

    return (
        <main className={styles.refreshPage}>
            <div className={styles.dotMatrix}>
                {Array.from({ length: 121 }).map((_, index) => (
                    <span
                        key={index}
                        className={styles.dot}
                        style={{
                            animationDelay: `${
                                (index % 11 + Math.floor(index / 11)) * 0.07
                            }s`,
                        }}
                    />
                ))}
            </div>
            
<ParticleLogo>
            <div className={styles.brand}>
                <h1>linkstagram</h1>

                <div className={styles.logoIcon}>
                    <img src="/logo.svg" alt="Linkstagram" />
                </div>
            </div>
            </ParticleLogo>

            
        </main>
    );
}
