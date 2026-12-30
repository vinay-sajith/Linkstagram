
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Navbar.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
    const navRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const navbar = navRef.current;
            const heroLogo = document.querySelector("[data-hero-brand]");

            gsap.set(navbar, {
                autoAlpha: 0,
                y: -20,
            });

            const showNavbar = () => {
                gsap.to(navbar, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.35,
                    ease: "power2.out",
                    overwrite: "auto",
                });

                gsap.to(heroLogo, {
                    autoAlpha: 0,
                    scale: 0.8,
                    y: -20,
                    duration: 0.35,
                    ease: "power2.out",
                    overwrite: "auto",
                });
            };

            const hideNavbar = () => {
                gsap.to(navbar, {
                    autoAlpha: 0,
                    y: -20,
                    duration: 0.3,
                    ease: "power2.in",
                    overwrite: "auto",
                });

                gsap.to(heroLogo, {
                    autoAlpha: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.35,
                    ease: "power2.out",
                    overwrite: "auto",
                });
            };

            ScrollTrigger.create({
                start: 140,
                onEnter: showNavbar,
                onLeaveBack: hideNavbar,
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <nav ref={navRef} className={styles.navbar}>
            <h2 className={styles.brand}>
                <span>linkstagram</span>

                <div className={styles.logoIcon}>
                    <img src="/logo.svg" alt="Linkstagram logo" />
                </div>
            </h2>
        </nav>
    );
}
