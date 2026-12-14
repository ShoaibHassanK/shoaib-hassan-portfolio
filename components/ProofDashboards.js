"use client";

import Image from 'next/image';
import styles from './ProofDashboards.module.css';

const GOOGLE_DASHBOARDS = [
    { src: '/dashboard-1.png', alt: 'Google Ads account dashboard' },
    { src: '/dashboard-2.png', alt: 'Google Ads campaign performance' },
    { src: '/dashboard-3.png', alt: 'Google Ads results' },
    { src: '/dashboard-4.png', alt: 'Google Ads ecommerce results' },
];

const META_DASHBOARDS = [
    { src: '/images/dashboards/meta-dash-1.png', alt: 'Meta Ads account overview' },
    { src: '/images/dashboards/meta-dash-2.png', alt: 'Meta Ads campaign data' },
    { src: '/images/dashboards/meta-dash-3.png', alt: 'Meta Ads ROAS and purchases' },
    { src: '/images/dashboards/meta-dash-4.png', alt: 'Meta Ads performance metrics' },
];

export default function ProofDashboards() {
    return (
        <section id="results" className={styles.section}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>Live Account Data</span>
                    <h2 className={styles.headline}>Trusted With Over $1 Million in Ad Spend</h2>
                    <p className={styles.sub}>
                        Real dashboards from real accounts. These are screenshots from active campaigns across Google Ads and Meta Ads. Not mockups, not projections.
                    </p>
                </div>

                <div className={styles.platformBlock}>
                    <div className={styles.platformLabel}>
                        <Image src="/google-ads-logo.png" alt="Google Ads" width={120} height={32} style={{ objectFit: 'contain' }} />
                        <span>Google Ads Accounts</span>
                        <span className={styles.swipeHint}>Swipe →</span>
                    </div>
                    <div className={styles.dashGrid} role="region" aria-label="Scrollable dashboard screenshots" tabIndex={0}>
                        {GOOGLE_DASHBOARDS.map((dash, i) => (
                            <div key={i} className={styles.dashCard}>
                                <Image
                                    src={dash.src}
                                    alt={dash.alt}
                                    width={700}
                                    height={420}
                                    style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.platformBlock}>
                    <div className={styles.platformLabel}>
                        <Image src="/facebook-logo.png" alt="Meta Ads" width={36} height={36} style={{ objectFit: 'contain', borderRadius: 8 }} />
                        <span>Meta Ads Accounts</span>
                        <span className={styles.swipeHint}>Swipe →</span>
                    </div>
                    <div className={styles.dashGrid} role="region" aria-label="Scrollable dashboard screenshots" tabIndex={0}>
                        {META_DASHBOARDS.map((dash, i) => (
                            <div key={i} className={styles.dashCard}>
                                <Image
                                    src={dash.src}
                                    alt={dash.alt}
                                    width={700}
                                    height={420}
                                    style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
