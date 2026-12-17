"use client";

import { useEffect, useState } from 'react';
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
    const [open, setOpen] = useState(null);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === 'Escape' && setOpen(null);
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <section id="results" className={styles.section}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>Live Account Data</span>
                    <h2 className={styles.headline}>Trusted With Over $1 Million in Ad Spend</h2>
                    <p className={styles.sub}>
                        Real dashboards from real accounts. Screenshots from active Google Ads and Meta Ads campaigns, not mockups or projections. Tap any screenshot to read the numbers.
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
                            <button key={i} type="button" className={styles.dashCard} onClick={() => setOpen(dash)} aria-label={`Enlarge: ${dash.alt}`}>
                                <Image
                                    src={dash.src}
                                    alt={dash.alt}
                                    width={700}
                                    height={420}
                                    style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                />
                            </button>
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
                            <button key={i} type="button" className={styles.dashCard} onClick={() => setOpen(dash)} aria-label={`Enlarge: ${dash.alt}`}>
                                <Image
                                    src={dash.src}
                                    alt={dash.alt}
                                    width={700}
                                    height={420}
                                    style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {open && (
                <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={open.alt} onClick={() => setOpen(null)}>
                    <button type="button" className={styles.close} onClick={() => setOpen(null)} aria-label="Close">Close</button>
                    <Image
                        src={open.src}
                        alt={open.alt}
                        width={1600}
                        height={900}
                        style={{ width: 'auto', height: 'auto', maxWidth: '96vw', maxHeight: '86vh' }}
                    />
                </div>
            )}
        </section>
    );
}
