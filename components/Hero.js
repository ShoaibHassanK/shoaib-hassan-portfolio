"use client";

import Link from 'next/link';
import Image from 'next/image';
import styles from './Hero.module.css';

const CLIENTS = [
    { name: "Infinite Orthodontics", src: "/logo-infinite-ortho.png" },
    { name: "Pure Raw Honey", src: "/logo-pure-raw-honey.png" },
    { name: "Rapid Performance", src: "/logo-rapid-performance.png" },
    { name: "Red Candy", src: "/logo-red-candy-strip.png" },
    { name: "Breast Form Store", src: "/logo-breast-form-store.png" },
];

export default function Hero() {
    return (
        <section className={styles.heroSection}>
            <div className={`container ${styles.content}`}>
                <div className={styles.badge}>
                    Google Ads &amp; Meta Ads Specialist
                </div>
                <h1 className={styles.headline}>
                    Turn Ad Spend Into Predictable Revenue
                </h1>
                <p className={styles.subHeadline}>
                    I'm Shoaib Hassan — a performance marketing specialist with 5+ years managing Google Ads and Meta Ads for ecommerce brands and local service businesses. Over $1 million in ad spend managed. Real results, no fluff.
                </p>

                <div className={styles.ctaGroup}>
                    <Link href="/book" className={styles.primaryCta}>
                        Get Your Free Audit
                    </Link>
                    <Link href="#case-studies" className={styles.secondaryCta}>
                        See My Work
                    </Link>
                </div>

                <div className={styles.trustBar}>
                    <div className={styles.trustStat}>
                        <span className={styles.trustValue}>$1M+</span>
                        <span className={styles.trustLabel}>Ad Spend Managed</span>
                    </div>
                    <div className={styles.trustDivider} />
                    <div className={styles.trustStat}>
                        <span className={styles.trustValue}>Avg. 25%</span>
                        <span className={styles.trustLabel}>CAC Reduction</span>
                    </div>
                    <div className={styles.trustDivider} />
                    <div className={styles.trustStat}>
                        <span className={styles.trustValue}>21+</span>
                        <span className={styles.trustLabel}>Clients Managed</span>
                    </div>
                    <div className={styles.trustDivider} />
                    <div className={styles.trustStat}>
                        <span className={styles.trustValue}>5+</span>
                        <span className={styles.trustLabel}>Years Experience</span>
                    </div>
                </div>

                <div className={styles.verticalTags}>
                    {['eCommerce', 'Healthcare', 'Legal', 'Home Services', 'B2B'].map((v) => (
                        <span key={v} className={styles.verticalTag}>{v}</span>
                    ))}
                </div>
            </div>

            <div className={styles.logoStrip}>
                <div className={styles.logoTrack}>
                    {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, index) => (
                        <div key={index} className={styles.logoItem}>
                            <Image
                                src={client.src}
                                alt={client.name}
                                width={120}
                                height={60}
                                style={{ objectFit: 'contain', opacity: 0.7 }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
