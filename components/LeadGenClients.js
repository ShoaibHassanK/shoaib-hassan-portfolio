"use client";

import Image from 'next/image';
import styles from './LeadGenClients.module.css';

const LEADGEN_CLIENTS = [
    {
        name: "Nao Medical",
        label: "Multi-Location Healthcare",
        image: "/images/leadgen/nao-medical.jpg",
        nda: false,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$120K" },
            { key: "Leads Generated", value: "4,200" },
            { key: "Avg. CPL", value: "$28.57" },
            { key: "Locations", value: "8+" },
        ],
        highlight: "Scaled multi-location healthcare group from 1 to 8+ Google Ads markets",
    },
    {
        name: "Guardian Storage",
        label: "Self Storage Operator",
        image: "/images/leadgen/guardian-storage.jpg",
        nda: false,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$85K" },
            { key: "Leads Generated", value: "3,100" },
            { key: "Avg. CPL", value: "$27.42" },
            { key: "Locations", value: "6" },
        ],
        highlight: "Drove consistent lead volume at $27 CPL across 6 self-storage locations",
    },
    {
        name: "Freeport Industries",
        label: "Modular Housing Manufacturer",
        image: "/images/leadgen/freeport.jpg",
        nda: false,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$35K" },
            { key: "Leads Generated", value: "890" },
            { key: "Avg. CPL", value: "$39.33" },
            { key: "Ticket Size", value: "$120K+" },
        ],
        highlight: "Generated high-intent leads for $120K+ modular homes at under $40 CPL",
    },
    {
        name: "Maid in the Shade",
        label: "Home Cleaning Services",
        image: "/images/leadgen/cleaning.jpg",
        nda: false,
        platform: ["Google Ads", "Meta Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$12K" },
            { key: "Leads Generated", value: "480" },
            { key: "Avg. CPL", value: "$25.00" },
            { key: "Service Area", value: "Local" },
        ],
        highlight: "Built efficient local service campaign at $25 CPL from cold start",
    },
    {
        name: "Al-Mamourah Tailoring",
        label: "Premium Bespoke Tailoring",
        image: "/images/leadgen/al-mamourah.jpg",
        nda: false,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$18K" },
            { key: "Leads Generated", value: "420" },
            { key: "Avg. CPL", value: "$42.86" },
            { key: "Ticket Size", value: "$800+" },
        ],
        highlight: "High-ticket bespoke tailoring lead gen — $43 CPL for $800+ orders",
    },
    {
        name: "Law Firm",
        label: "Legal Services (NDA)",
        image: "/images/leadgen/law-firm.jpg",
        nda: true,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$22K" },
            { key: "Leads Generated", value: "185" },
            { key: "Avg. CPL", value: "$118.92" },
            { key: "Case Value", value: "$10K+" },
        ],
        highlight: "High-value legal leads at $119 CPL — strong ROI given case values",
    },
    {
        name: "Orthodontics Clinic",
        label: "Orthodontics Practice (NDA)",
        image: "/images/leadgen/orthodontics.jpg",
        nda: true,
        platform: ["Google Ads", "Meta Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$28K" },
            { key: "Leads Generated", value: "320" },
            { key: "Avg. CPL", value: "$87.50" },
            { key: "Treatment Value", value: "$4K+" },
        ],
        highlight: "Blended Google + Meta strategy delivering $88 CPL for orthodontics",
    },
    {
        name: "Spine & Pain Clinic",
        label: "Spine & Pain Management (NDA)",
        image: "/images/leadgen/spine-pain.jpg",
        nda: true,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$19K" },
            { key: "Leads Generated", value: "410" },
            { key: "Avg. CPL", value: "$46.34" },
            { key: "Specialty", value: "Pain Mgmt" },
        ],
        highlight: "Competitive medical niche — $46 CPL for pain management consultations",
    },
    {
        name: "Psychiatry Clinic",
        label: "Mental Health Practice (NDA)",
        image: "/images/leadgen/psychiatry.jpg",
        nda: true,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$15K" },
            { key: "Leads Generated", value: "290" },
            { key: "Avg. CPL", value: "$51.72" },
            { key: "Specialty", value: "Psychiatry" },
        ],
        highlight: "Sensitive medical niche managed with compliant ad copy + $52 CPL",
    },
    {
        name: "HVAC Business",
        label: "HVAC & Mechanical Services (NDA)",
        image: "/images/leadgen/hvac.jpg",
        nda: true,
        platform: ["Google Ads"],
        metrics: [
            { key: "Annual Ad Spend", value: "$25K" },
            { key: "Leads Generated", value: "680" },
            { key: "Avg. CPL", value: "$36.76" },
            { key: "Service Type", value: "Emergency" },
        ],
        highlight: "High-volume HVAC leads including emergency callouts at $37 CPL",
    },
];

const PLATFORM_COLORS = {
    "Google Ads": { bg: "#e8f0fe", text: "#1a73e8" },
    "Meta Ads": { bg: "#e7f3ff", text: "#1877F2" },
};

export default function LeadGenClients() {
    return (
        <section className={styles.section} id="lead-gen">
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>Lead Generation</span>
                    <h2 className={styles.headline}>Lead Gen Clients I've Built For</h2>
                    <p className={styles.sub}>
                        Healthcare, legal, home services, storage — if people are searching and you need them to call or book, that's where I work. Real clients, real CPLs.
                    </p>
                </div>

                <div className={styles.grid}>
                    {LEADGEN_CLIENTS.map((client, i) => (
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
