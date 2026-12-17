"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./RoasReadout.module.css";

// Real endpoints from the Red Candy case study: ROAS 0.98x -> 2.89x in under 2 months.
const START = 0.98;
const END = 2.89;
const DELAY = 400;
const DURATION = 1800;

export default function RoasReadout() {
    const [roas, setRoas] = useState(END);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let frame;
        setRoas(START);
        const begin = performance.now() + DELAY;
        const tick = (now) => {
            const t = Math.min(Math.max((now - begin) / DURATION, 0), 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setRoas(START + (END - START) * eased);
            if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, []);

    // plot: x 40..390, y = 220 - roas * 56.25 (0x at 220, 3.2x at 40)
    const y = (v) => 220 - v * 56.25;

    return (
        <figure className={styles.card} aria-label="Red Candy ROAS rose from 0.98x to 2.89x in under two months">
            <figcaption className={styles.head}>
                <span className={styles.source}>Red Candy, Google Ads</span>
                <span className={styles.window}>First 60 days</span>
            </figcaption>

            <div className={styles.readout}>
                <span className={styles.value}>{roas.toFixed(2)}x</span>
                <span className={styles.metric}>ROAS</span>
            </div>

            <svg viewBox="0 0 420 192" className={styles.chart} role="img" aria-hidden="true">
                {[1, 2, 3].map((v) => (
                    <g key={v}>
                        <line x1="40" x2="400" y1={y(v)} y2={y(v)} className={v === 1 ? styles.spendLine : styles.grid} />
                        <text x="0" y={y(v) + 4} className={styles.tick}>{v}x</text>
                    </g>
                ))}
                <text x="400" y={y(1) + 16} textAnchor="end" className={styles.spendLabel}>1.0x: revenue equals ad spend</text>

                <path
                    d={`M40,${y(START)} C150,${y(1.02)} 210,${y(1.5)} 260,${y(2.1)} S350,${y(2.8)} 390,${y(END)}`}
                    pathLength="1"
                    className={styles.line}
                />
                <circle cx="40" cy={y(START)} r="4.5" className={styles.startDot} />
                <circle cx="390" cy={y(END)} r="6" className={styles.endDot} />
                <text x="46" y={y(START) - 10} className={styles.pointLabel}>0.98x</text>
                <text x="384" y={y(END) - 14} textAnchor="end" className={styles.pointLabel}>2.89x</text>
            </svg>

            <p className={styles.note}>
                Unprofitable to profitable in under two months.{" "}
                <Link href="/case-studies/red-candy" className={styles.link}>Read the Red Candy case study</Link>
            </p>
        </figure>
    );
}
