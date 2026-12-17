"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./BreakEven.module.css";

const MAX_ROAS = 8; // right edge of the scale
const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;

const NUMBERS = [
    {
        name: "MER",
        formula: "Total revenue ÷ total ad spend",
        use: "Judges the whole business. Platform ROAS can claim the same sale twice across Google and Meta, MER cannot.",
    },
    {
        name: "Break-even ROAS",
        formula: "1 ÷ gross margin",
        use: "The floor. Below it, every extra dollar of spend loses money, whatever the dashboard says.",
    },
    {
        name: "LTV:CAC",
        formula: "Customer lifetime gross profit ÷ cost to acquire them",
        use: "Decides how hard to scale. 3:1 is the usual benchmark. MER includes returning buyers, so I track new-customer CAC on its own.",
    },
];

export default function BreakEven() {
    const [margin, setMargin] = useState(40);
    const [revenue, setRevenue] = useState(100000);
    const [spend, setSpend] = useState(25000);

    const breakEven = 100 / margin;
    const mer = spend > 0 ? revenue / spend : 0;
    const profitAfterAds = (revenue * margin) / 100 - spend;
    const pos = Math.min(breakEven / MAX_ROAS, 1) * 100;
    const merPos = Math.min(mer / MAX_ROAS, 1) * 100;
    const clears = mer >= breakEven;

    return (
        <section className={styles.section} id="break-even">
            <div className={`container ${styles.grid}`}>
                <div className={styles.copy}>
                    <h2 className={styles.title}>Platform ROAS shows what ads claim. MER shows how the business is doing.</h2>
                    <p className={styles.text}>
                        Both have the same floor: 1 divided by your gross margin. Enter your own numbers to see whether the business clears it, and how much is left after ad spend.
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

                    <div className={styles.inputs}>
                        <label className={styles.field}>
                            <span>Monthly revenue, all sources</span>
                            <input type="number" min="0" inputMode="numeric" value={revenue} onChange={(e) => setRevenue(Math.max(0, Number(e.target.value)))} />
                        </label>
                        <label className={styles.field}>
                            <span>Monthly ad spend, all platforms</span>
                            <input type="number" min="0" inputMode="numeric" value={spend} onChange={(e) => setSpend(Math.max(0, Number(e.target.value)))} />
                        </label>
                    </div>
                    <p className={styles.hint}>Example numbers. Replace them with yours.</p>

                    <div className={styles.results} aria-live="polite">
                        <div>
                            <span className={styles.resultLabel}>Break-even ROAS</span>
                            <span className={styles.resultValue}>{breakEven.toFixed(2)}x</span>
                        </div>
                        <div>
                            <span className={styles.resultLabel}>Your MER</span>
                            <span className={`${styles.resultValue} ${clears ? styles.good : styles.bad}`}>{mer.toFixed(2)}x</span>
                        </div>
                    </div>

                    <div className={styles.scale} aria-hidden="true">
                        <div className={styles.lose} style={{ width: `${pos}%` }} />
                        <div className={styles.win} style={{ left: `${pos}%` }} />
                        <div className={styles.marker} style={{ left: `${pos}%` }} />
                        <div className={styles.example} style={{ left: `${merPos}%` }} />
                    </div>
                    <div className={styles.legend}>
                        <span className={styles.loseText}>Losing money</span>
                        <span className={styles.winText}>Profitable</span>
                    </div>

                    <p className={styles.verdict}>
                        {clears
                            ? `MER clears break-even. After ad spend, ${money(profitAfterAds)} a month is left to cover other costs.`
                            : `MER is below break-even. After ad spend, the business is ${money(Math.abs(profitAfterAds))} a month short, before other costs.`}
                    </p>
                </div>
            </div>

            <div className={`container ${styles.numbers}`}>
                {NUMBERS.map((n) => (
                    <div key={n.name} className={styles.number}>
                        <h3 className={styles.numberName}>{n.name}</h3>
                        <p className={styles.formula}>{n.formula}</p>
                        <p className={styles.use}>{n.use}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
