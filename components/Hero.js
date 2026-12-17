"use client";

import Link from 'next/link';
import Image from 'next/image';
import CountUp from './CountUp';
import RoasReadout from './RoasReadout';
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
            <div className={`container ${styles.heroGrid}`}>
                <div className={styles.copy}>
                    <p className={styles.role}>Google Ads and Meta Ads specialist</p>
                    <h1 className={styles.headline}>
                        Turn ad spend into predictable revenue
                    </h1>
                    <p className={styles.subHeadline}>
                        I'm Shoaib Hassan. I run Google Ads and Meta Ads for ecommerce brands and local service businesses. I judge every account on MER, the number that shows how the business is really doing, check it against break-even ROAS, and scale on LTV:CAC and new-customer acquisition cost.
                    </p>

                    <div className={styles.ctaGroup}>
                        <Link href="/book" className={styles.primaryCta}>
                            Book your free audit
                        </Link>
                        <Link href="#results" className={styles.secondaryCta}>
                            See account dashboards
                        </Link>
                    </div>

                    <dl className={styles.stats}>
                        <div className={styles.stat}>
                            <dt className={styles.statLabel}>Ad spend managed</dt>
                            <dd className={styles.statValue}><CountUp to={1} prefix="$" suffix="M+" /></dd>
                        </div>
                        <div className={styles.stat}>
                            <dt className={styles.statLabel}>Average CAC reduction</dt>
                            <dd className={styles.statValue}><CountUp to={25} suffix="%" /></dd>
                        </div>
                        <div className={styles.stat}>
                            <dt className={styles.statLabel}>Clients managed</dt>
                            <dd className={styles.statValue}><CountUp to={50} suffix="+" /></dd>
                        </div>
                        <div className={styles.stat}>
                            <dt className={styles.statLabel}>Years in paid media</dt>
                            <dd className={styles.statValue}><CountUp to={5} suffix="+" /></dd>
                        </div>
                    </dl>
                </div>

                <div className={styles.visual}>
                    <RoasReadout />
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
