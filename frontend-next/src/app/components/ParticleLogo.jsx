
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./ParticleLogo.module.css";

export default function ParticleLogo({ onComplete }) {
    const canvasRef = useRef(null);
    const brandRef = useRef(null);
    const onCompleteRef = useRef(onComplete);

    // Keep the latest callback without restarting the animation.
    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const brand = brandRef.current;

        if (!canvas || !brand) return;

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        const width = 1200;
        const height = 300;

        canvas.width = width;
        canvas.height = height;

        const source = document.createElement("canvas");
        source.width = width;
        source.height = height;

        const sourceCtx = source.getContext("2d");

        if (!sourceCtx) return;

        let particles = [];
        let frame;
        let timeline;
        let cancelled = false;

        const logo = new Image();

        logo.onload = () => {
            if (cancelled) return;

            // Draw the wordmark and logo into the particle source.
            sourceCtx.clearRect(0, 0, width, height);

            const fontSize = 105;

            sourceCtx.font = `800 ${fontSize}px Arial`;
            sourceCtx.textBaseline = "middle";

            const title = "linkstagram";
            const textWidth = sourceCtx.measureText(title).width;

            const iconSize = 95;
            const gap = 18;

            const totalWidth = textWidth + gap + iconSize;
            const startX = (width - totalWidth) / 2;

            // Draw the title.
            sourceCtx.fillStyle = "#ffffff";

            sourceCtx.fillText(
                title,
                startX,
                height / 2
            );

            // Draw the white rounded background behind the SVG.
            const iconX = startX + textWidth + gap;
            const iconY = (height - iconSize) / 2;

            sourceCtx.beginPath();

            sourceCtx.roundRect(
                iconX,
                iconY,
                iconSize,
                iconSize,
                18
            );

            sourceCtx.fill();

            // Draw the SVG logo.
            sourceCtx.save();

            sourceCtx.translate(
                iconX + iconSize / 2,
                iconY + iconSize / 2
            );

            sourceCtx.rotate(-0.26);

            sourceCtx.drawImage(
                logo,
                -iconSize * 0.6,
                -iconSize / 2,
                iconSize * 1.2,
                iconSize
            );

            sourceCtx.restore();

            // Sample the pixels to create particle destinations.
            const imageData = sourceCtx.getImageData(
                0,
                0,
                width,
                height
            );

            const step = 5;

            for (let y = 0; y < height; y += step) {
                for (let x = 0; x < width; x += step) {
                    const index = (y * width + x) * 4;
                    const alpha = imageData.data[index + 3];

                    if (alpha > 100) {
                        particles.push({
                            x: Math.random() * width,
                            y: Math.random() * height,
                            targetX: x,
                            targetY: y,
                            radius: 1.5 + Math.random() * 0.5,
                            opacity: 0.3 + Math.random() * 0.7,
                        });
                    }
                }
            }

            // Animation progress controlled by GSAP.
            const animation = { progress: 0 };

            // Render particles on the canvas.
            function render() {
                if (cancelled) return;

                ctx.clearRect(0, 0, width, height);

                particles.forEach((particle) => {
                    const x =
                        particle.x +
                        (particle.targetX - particle.x) *
                        animation.progress;

                    const y =
                        particle.y +
                        (particle.targetY - particle.y) *
                        animation.progress;

                    ctx.beginPath();

                    ctx.arc(
                        x,
                        y,
                        particle.radius,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = `rgba(255,255,255,${particle.opacity})`;

                    ctx.fill();
                });

                frame = requestAnimationFrame(render);
            }

            render();

            // GSAP particle formation and solid logo reveal.
            timeline = gsap.timeline({
                delay: 0.3,

                onComplete: () => {
                    if (!cancelled) {
                        onCompleteRef.current?.();
                    }
                },
            });

            // Particles form the logo and title.
            timeline.to(animation, {
                progress: 1,
                duration: 2.5,
                ease: "power3.inOut",
            });

            // Brief pause after formation.
            timeline.to({}, {
                duration: 0.3,
            });

            // Reveal the solid logo.
            timeline.to(brand, {
                opacity: 1,
                duration: 0.7,
                ease: "power2.out",
            });

            // Fade out the particles.
            timeline.to(
                canvas,
                {
                    opacity: 0,
                    duration: 0.7,
                    ease: "power2.out",
                },
                "<"
            );
        };

        // Handle SVG loading errors.
        logo.onerror = () => {
            if (!cancelled) {
                onCompleteRef.current?.();
            }
        };

        logo.src = "/logo.svg";

        // Cleanup animation and event handlers.
        return () => {
            cancelled = true;

            cancelAnimationFrame(frame);

            timeline?.kill();

            logo.onload = null;
            logo.onerror = null;
        };
    }, []);

    return (
        <div className={styles.particleContainer}>
            <canvas
                ref={canvasRef}
                className={styles.particleCanvas}
                aria-hidden="true"
            />

            <div
                ref={brandRef}
                className={styles.solidBrand}
            >
                <h1>linkstagram</h1>

                <div className={styles.logoIcon}>
                    <img src="/logo.svg" alt="" />
                </div>
            </div>
        </div>
    );
}
