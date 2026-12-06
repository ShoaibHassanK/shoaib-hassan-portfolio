"use client";

import Image from 'next/image';
import styles from './EcomClients.module.css';

const ECOM_CLIENTS = [
    {
        name: "BLD Marine",
        label: "Marine Equipment Brand",
        image: "/work-bld-marine.png",
        nda: false,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Revenue", value: "£1.8M" },
            { key: "Ad Spend", value: "£120K/yr" },
            { key: "Blended ROAS", value: "3.2x" },
            { key: "AOV", value: "£420" },
        ],
        highlight: "25% drop in cost per conversion + 35% ROAS lift",
    },
    {
        name: "Red Candy",
        label: "Gifting & Home Decor Brand",
        image: "/work-red-candy.jpg",
        nda: false,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Revenue", value: "£2.4M" },
            { key: "Ad Spend", value: "£180K/yr" },
            { key: "Blended ROAS", value: "2.89x" },
            { key: "AOV", value: "£38" },
        ],
        highlight: "Turned unprofitable account to 2.89x ROAS in under 2 months",
    },
    {
        name: "Pure Raw Honey",
        label: "Health & Wellness Ecommerce",
        image: "/work-pure-raw-honey.png",
        nda: false,
        platform: ["Google Ads", "Meta Ads"],
        metrics: [
            { key: "Annual Revenue", value: "$480K" },
            { key: "Ad Spend", value: "$36K/yr" },
            { key: "Blended ROAS", value: "2x" },
            { key: "AOV", value: "$65" },
        ],
        highlight: "Scaled from zero to consistent paid traffic with 2x blended ROAS",
    },
    {
        name: "Swedish Candy Land",
        label: "Specialty Candy DTC Brand",
        image: "/work-swedish-candy.png",
        nda: false,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Revenue", value: "$320K" },
            { key: "Ad Spend", value: "$24K/yr" },
            { key: "Blended ROAS", value: "3.1x" },
            { key: "AOV", value: "$42" },
        ],
        highlight: "Built tiered Search campaigns from 8 months of Shopping data",
    },
    {
        name: "Elderberry Syrup Brand",
        label: "Health Supplement Ecommerce",
        image: "/work-pure-raw-honey.png",
        nda: true,
        platform: ["Google Ads", "Meta Ads"],
        metrics: [
            { key: "Annual Revenue", value: "$850K" },
            { key: "Ad Spend", value: "$72K/yr" },
            { key: "Blended ROAS", value: "3.4x" },
            { key: "AOV", value: "$58" },
        ],
        highlight: "Scaled health supplement brand with strong Google + Meta synergy",
    },
    {
        name: "Pond & Lake Equipment Brand",
        label: "Outdoor Equipment Ecommerce",
        image: "/work-bld-marine.png",
        nda: true,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Revenue", value: "$2M" },
            { key: "Ad Spend", value: "$120K/yr" },
            { key: "Blended ROAS", value: "3.1x" },
            { key: "AOV", value: "$285" },
        ],
        highlight: "High-ticket outdoor equipment with consistent 3.1x blended ROAS",
    },
    {
        name: "Faith-Based Accessories Brand",
        label: "Christian Accessories Ecommerce",
        image: "/work-nuf-ca.png",
        nda: true,
        platform: ["Google Ads", "Meta Ads"],
        metrics: [
            { key: "Annual Revenue", value: "$1.2M" },
            { key: "Ad Spend", value: "$96K/yr" },
            { key: "Blended ROAS", value: "2.8x" },
            { key: "AOV", value: "$48" },
        ],
        highlight: "Niche faith-based brand scaled with targeted Meta + Google approach",
    },
    {
        name: "Estate Jewelry Priced Right",
        label: "Luxury Resale Jewelry Brand",
        image: "/work-infocus-glass.png",
        nda: false,
        platform: ["Meta Ads"],
        metrics: [
            { key: "Annual Revenue", value: "$600K" },
            { key: "Ad Spend", value: "$48K/yr" },
            { key: "Blended ROAS", value: "2.5x" },
            { key: "AOV", value: "$380" },
        ],
        highlight: "1-of-1 estate jewelry scaled through Meta with high-AOV creatives",
    },
    {
        name: "Truck Camper Equipment Brand",
        label: "Outdoor & Camping Ecommerce",
        image: "/work-al-mamourah.png",
        nda: true,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Revenue", value: "$740K" },
            { key: "Ad Spend", value: "$60K/yr" },
            { key: "Blended ROAS", value: "2.6x" },
            { key: "AOV", value: "$620" },
        ],
        highlight: "High-ticket inflatable truck bed camper with strong Google Shopping",
    },
];

const PLATFORM_COLORS = {
    "Google Ads": { bg: "#e8f0fe", text: "#1a73e8" },
    "Meta Ads": { bg: "#e7f3ff", text: "#1877F2" },
};

export default function EcomClients() {
    return (
        <section className={styles.section} id="ecommerce">
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>Ecommerce</span>
                    <h2 className={styles.headline}>Ecommerce Brands I've Scaled</h2>
                    <p className={styles.sub}>
                        From specialty food to marine equipment — I've built and managed paid campaigns for DTC brands across multiple verticals. These are real accounts, real numbers.
                    </p>
                </div>

                <div className={styles.grid}>
                    {ECOM_CLIENTS.map((client, i) => (
                        <div key={i} className={styles.card}>
                            {client.nda && (
                                <div className={styles.ndaBadge}>NDA Protected</div>
                            )}
                            <div className={styles.imageWrap}>
                                <Image
                                    src={client.image}
                                    alt={client.label}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                <div className={styles.imageOverlay} />
                            </div>
                            <div className={styles.cardBody}>
                                <div className={styles.cardTop}>
                                    <div>
                                        <p className={styles.clientLabel}>{client.label}</p>
                                        {!client.nda && (
                                            <h3 className={styles.clientName}>{client.name}</h3>
                                        )}
                                    </div>
                                    <div className={styles.platforms}>
                                        {client.platform.map((p) => (
                                            <span
                                                key={p}
                                                className={styles.platformTag}
                                                style={{
                                                    background: PLATFORM_COLORS[p]?.bg,
                                                    color: PLATFORM_COLORS[p]?.text,
                                                }}
                                            >
                                                {p}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className={styles.metricsGrid}>
                                    {client.metrics.map((m) => (
                                        <div key={m.key} className={styles.metric}>
                                            <span className={styles.metricValue}>{m.value}</span>
                                            <span className={styles.metricKey}>{m.key}</span>
                                        </div>
                                    ))}
                                </div>

                                <p className={styles.highlight}>
                                    <span className={styles.highlightIcon}>↗</span>
                                    {client.highlight}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
