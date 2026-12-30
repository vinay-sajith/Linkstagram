"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import ParticleLogo from "../../ParticleLogo";
import styles from "./page.module.css";

export default function TransitionPage() {
  const router = useRouter();

  const handleAnimationComplete = useCallback(() => {
    router.replace("/");
  }, [router]);

  return (
    <main className={styles.transitionPage}>
      <ParticleLogo onComplete={handleAnimationComplete} />
    </main>
  );
}