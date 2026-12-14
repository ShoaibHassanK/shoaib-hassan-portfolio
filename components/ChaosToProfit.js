'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './ChaosToProfit.module.css';

const ChaosToProfit = () => {
    const [activeRoleIndex, setActiveRoleIndex] = useState(0);
    const roles = ['Service', 'Ecommerce', 'SAAS'];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className={styles.section}>
            <div className={styles.container}>

                {/* PERFECT MARKETER / PROFILE SNAPSHOT SECTION */}
                <div className={styles.splitSection}>

                    {/* Left: HEADLINE & TIMELINE */}
                    <div className={styles.leftColumn}>
                        <h2 className={styles.partnerHeadline}>
                            The Partner<br />
                            <span className={styles.blueText}>You Need</span>
                        </h2>

                        <div className={styles.timeline}>
                            {[
                                { label: 'Today', title: 'Outline Your Goals', active: true },
                                { label: 'Tomorrow', title: 'Custom Strategy Call', active: false },
                                { label: 'This Week', title: 'Launch Campaigns', active: false },
                                { label: 'Next Week', title: 'Scale & Optimize', active: false }
                            ].map((step, i) => (
                                <div key={i} className={styles.timelineItem}>
                                    <span className={`${styles.timelineDot} ${step.active ? styles.dotActive : styles.dotInactive}`}></span>
                                    <span className={`${styles.timelineLabel} ${step.active ? styles.labelActive : styles.labelInactive}`}>
                                        {step.label}
                                    </span>
                                    <h4 className={styles.timelineTitle}>{step.title}</h4>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: PROFILE INTERACTIVE CARD */}
                    <div className={styles.rightColumn}>
                        <div className={styles.blendedWrapper}>

                            {/* Mad Libs Text */}
                            <div className={styles.madLibs}>
                                <p>
                                    <span style={{ fontWeight: 700, color: '#0B1B3A' }}>I help</span>{' '}
                                    <span className={styles.roleHighlight}>
                                        {roles[activeRoleIndex]}
                                    </span>
                                </p>
                                <p>
                                    businesses with
                                    <span className={styles.genericTag}>Google Ads &amp; Meta Ads</span>
                                </p>
                                <p>
                                    to achieve
                                    <span className={styles.brandTag}>Lower CAC</span>
                                    <span style={{ color: '#9ca3af', margin: '0 0.5rem' }}>&</span>
                                    <span className={styles.brandTag}>Profitability</span>
                                </p>
                            </div>

                            {/* Profile Card */}
                            <div className={styles.profileInner} style={{ backgroundColor: '#F0F7FF', borderColor: '#DAE7F7' }}>
                                <div className={styles.profileImage}>
                                    <Image
                                        src="/shoaib-profile-new.jpg"
                                        alt="Shoaib Hassan"
                                        fill
                                        className={styles.imageStyle}
                                    />
                                </div>
                                <div className={styles.profileInfo}>
                                    <h3 className={styles.profileName}>Shoaib Hassan</h3>
                                    <div className={styles.googlePartner}>
                                        <Image src="/google-ads-logo.png" width={24} height={24} alt="Google Ads" style={{ objectFit: 'contain' }} />
                                        <Image src="/facebook-logo.png" width={22} height={22} alt="Meta Ads" style={{ objectFit: 'contain', borderRadius: 4 }} />
                                        <span>Google Ads &amp; Meta Ads Expert</span>
                                    </div>

                                    <div className={styles.statBadgeContainer}>
                                        <span className={styles.statBadgeBlue}>Over $1M Ad Spend Managed</span>
                                        <span className={styles.statBadgeGreen}>Avg. 25% CAC Reduction</span>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Tags */}
                            <div className={styles.bottomTags}>
                                {[
                                    'Google Ads Specialist',
                                    'Meta Ads Specialist',
                                    'eCommerce Growth',
                                    'Lead Gen',
                                    'Audit & Strategy',
                                    'Conversion Tracking',
                                    'GA4 Expert',
                                    'ROAS Focused',
                                    'Campaign Scale'
                                ].map((item) => (
                                    <span key={item} className={styles.bottomTagItem}>
                                        <svg className={styles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                        {item}
                                    </span>
                                ))}
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default ChaosToProfit;
