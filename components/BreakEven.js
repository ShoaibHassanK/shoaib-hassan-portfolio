"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./BreakEven.module.css";

const MAX_ROAS = 8; // right edge of the scale
const EXAMPLE_ROAS = 2.89; // Red Candy result from the case study

export default function BreakEven() {
    const [margin, setMargin] = useState(40);
    const breakEven = 100 / margin;
    const pos = Math.min(breakEven / MAX_ROAS, 1) * 100;
    const examplePos = (EXAMPLE_ROAS / MAX_ROAS) * 100;
    const clears = EXAMPLE_ROAS >= breakEven;

    return (
        <section className={styles.section} id="break-even">
            <div className={`container ${styles.grid}`}>
                <div className={styles.copy}>
                    <h2 className={styles.title}>A ROAS number means nothing until it sits next to break-even</h2>
                    <p className={styles.text}>
                        Break-even ROAS is 1 divided by your gross margin. Below it, every sale loses money, even when the ad platform reports a healthy return. Set your margin to see where your line is.
                    </p>
                    <Link href="/book" className={styles.cta}>Get my account checked against break-even</Link>
                </div>

                <div className={styles.tool}>
                    <label htmlFor="margin" className={styles.label}>
                        Gross margin
                        <output className={styles.marginValue}>{margin}%</output>
                    </label>
                    <input
                        id="margin"
                        type="range"
                        min="10"
                        max="90"
                        step="1"
                        value={margin}
                        onChange={(e) => setMargin(Number(e.target.value))}
                        className={styles.slider}
                    />

                    <div className={styles.result} aria-live="polite">
                        <span className={styles.resultLabel}>Break-even ROAS</span>
                        <span className={styles.resultValue}>{breakEven.toFixed(2)}x</span>
                    </div>

                    <div className={styles.scale} aria-hidden="true">
                        <div className={styles.lose} style={{ width: `${pos}%` }} />
                        <div className={styles.win} style={{ left: `${pos}%` }} />
                        <div className={styles.marker} style={{ left: `${pos}%` }} />
                        <div className={styles.example} style={{ left: `${examplePos}%` }} />
                    </div>
                    <div className={styles.legend}>
                        <span className={styles.loseText}>Losing money</span>
                        <span className={styles.winText}>Profitable</span>
                    </div>

                    <p className={styles.example2}>
                        {clears
                            ? `A 2.89x ROAS, like the Red Candy result, is profitable at a ${margin}% margin.`
                            : `A 2.89x ROAS, like the Red Candy result, would still lose money at a ${margin}% margin.`}
                    </p>
                </div>
            </div>
        </section>
    );
}
