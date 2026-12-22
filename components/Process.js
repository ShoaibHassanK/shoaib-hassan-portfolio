"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Process.module.css";

const STEPS = [
    {
        tab: "Tracking",
        title: "First, check the number is real",
        text: "Before any decision, I check which conversion actions are set as primary, whether purchases and leads are counted once, and whether Consent Mode and server-side events are filling the gaps.",
        visual: "tracking",
    },
    {
        tab: "Break-even",
        title: "Set the floor from margin",
        text: "Break-even ROAS is 1 divided by gross margin. Every campaign and product gets compared with it, not with a generic target.",
        visual: "margin",
        link: { href: "#break-even", label: "Try it with your margin" },
    },
    {
        tab: "MER",
        title: "Judge the business, not the platform",
        text: "Google and Meta each claim credit for the same order. MER is total revenue over total ad spend, so it shows what the business actually got.",
        visual: "mer",
    },
    {
        tab: "Structure",
        title: "Split spend by profit, not by category",
        text: "Products go into high, mid and low margin campaigns. High margin gets aggressive bidding. Low margin gets protective limits.",
        visual: "tiers",
        link: { href: "/case-studies/bld-marine", label: "See it on BLD Marine" },
    },
    {
        tab: "Scale",
        title: "Scale on new customers, one change at a time",
        text: "I watch new-customer CAC and LTV:CAC, not just blended ROAS. One change per campaign, then 14 days before the next, so the cause is clear.",
        visual: "scale",
    },
];

function Visual({ kind }) {
    if (kind === "tracking") {
        const rows = [
            ["Purchase", "Primary", true],
            ["Qualified lead", "Primary", true],
            ["Add to cart", "Secondary", false],
            ["Page view", "Secondary", false],
        ];
        return (
            <div className={styles.rows}>
                {rows.map(([n, t, on], i) => (
                    <div key={n} className={styles.row} style={{ animationDelay: `${i * 90}ms` }}>
                        <span>{n}</span>
                        <span className={on ? styles.tagOn : styles.tagOff}>{t}</span>
                    </div>
                ))}
                <p className={styles.caption}>Only real outcomes should drive bidding.</p>
            </div>
        );
    }
    if (kind === "margin") {
        return (
            <div className={styles.margin}>
                {[["20% margin", 5], ["40% margin", 2.5], ["60% margin", 1.67]].map(([l, v], i) => (
                    <div key={l} className={styles.barRow}>
                        <span className={styles.barLabel}>{l}</span>
                        <div className={styles.barTrack}>
                            <div className={styles.barFill} style={{ width: `${(v / 5) * 100}%`, animationDelay: `${i * 120}ms` }} />
                        </div>
                        <span className={styles.barValue}>{v}x</span>
                    </div>
                ))}
                <p className={styles.caption}>Break-even ROAS at each margin.</p>
            </div>
        );
    }
    if (kind === "mer") {
        return (
            <div className={styles.mer}>
                <div className={styles.merCard}>
                    <span className={styles.merLabel}>Google Ads says</span>
                    <b>Its own ROAS</b>
                </div>
                <div className={styles.merCard}>
                    <span className={styles.merLabel}>Meta Ads says</span>
                    <b>Its own ROAS</b>
                </div>
                <div className={`${styles.merCard} ${styles.merMain}`}>
                    <span className={styles.merLabel}>MER</span>
                    <b>Revenue ÷ all ad spend</b>
                </div>
                <p className={styles.caption}>Same order, counted by each platform. MER counts it once.</p>
            </div>
        );
    }
    if (kind === "tiers") {
        return (
            <div className={styles.tiers}>
                {[["High margin", "Push for conversions", 3], ["Mid margin", "Steady bids", 2], ["Low margin", "Protective limits", 1]].map(([n, d, w], i) => (
                    <div key={n} className={styles.tier} style={{ animationDelay: `${i * 110}ms` }}>
                        <div className={styles.tierDots}>{Array.from({ length: 3 }).map((_, k) => <i key={k} className={k < w ? styles.dotOn : ""} />)}</div>
                        <b>{n}</b>
                        <span>{d}</span>
                    </div>
                ))}
            </div>
        );
    }
    return (
        <div className={styles.scaleBox}>
            <div className={styles.scaleLine}>
                {["Change", "Wait 14 days", "Compare", "Keep, undo or adjust"].map((t, i) => (
                    <div key={t} className={styles.scaleStep} style={{ animationDelay: `${i * 110}ms` }}>
                        <i />
                        <span>{t}</span>
                    </div>
                ))}
            </div>
            <p className={styles.caption}>LTV:CAC decides how hard to push. 3:1 is the usual benchmark.</p>
        </div>
    );
}

export default function Process() {
    const [i, setI] = useState(0);
    const s = STEPS[i];
    return (
        <section className={styles.section} id="process">
            <div className="container">
                <h2 className={styles.heading}>How I judge an account before I touch it</h2>
                <div className={styles.card}>
                    <div className={styles.panel} key={i}>
                        <div className={styles.copy}>
                            <span className={styles.big}>{i + 1}</span>
                            <h3 className={styles.title}>{s.title}</h3>
                            <p className={styles.text}>{s.text}</p>
                            {s.link && <Link href={s.link.href} className={styles.link}>{s.link.label}</Link>}
                        </div>
                        <div className={styles.visual}><Visual kind={s.visual} /></div>
                    </div>
                    <div className={styles.tabs} role="tablist" aria-label="Account review steps">
                        {STEPS.map((st, n) => (
                            <button
                                key={st.tab}
                                role="tab"
                                aria-selected={n === i}
                                className={`${styles.tab} ${n === i ? styles.tabActive : ""}`}
                                onClick={() => setI(n)}
                            >
                                <span className={styles.tabNum}>{n + 1}</span> {st.tab}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
