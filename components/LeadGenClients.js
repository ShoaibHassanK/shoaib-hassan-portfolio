"use client";

import Image from "next/image";
import styles from "./LeadGenClients.module.css";

const LEADGEN_CLIENTS = [
  // ── Named clients ──────────────────────────────────────────────
  {
    name: "Nao Medical",
    label: "Multi-Location Healthcare",
    image: "/images/leadgen/nao-medical.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$120K" },
      { key: "Leads", value: "4,200" },
      { key: "CPL", value: "$28.57" },
    ],
    highlight: "4,200 qualified patient leads at $28.57 CPL",
  },
  {
    name: "Guardian Storage",
    label: "Self-Storage",
    image: "/images/leadgen/guardian-storage.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$85K" },
      { key: "Leads", value: "3,100" },
      { key: "CPL", value: "$27.42" },
    ],
    highlight: "3,100 storage leads under $28 CPL",
  },
  {
    name: "Al-Mamourah",
    label: "Real Estate",
    image: "/images/leadgen/al-mamourah.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$18K" },
      { key: "Leads", value: "420" },
      { key: "CPL", value: "$42.86" },
    ],
    highlight: "420 high-intent real estate leads",
  },
  {
    name: "Maid in the Shade",
    label: "Home Cleaning",
    image: "/images/leadgen/cleaning.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$12K" },
      { key: "Leads", value: "480" },
      { key: "CPL", value: "$25.00" },
    ],
    highlight: "480 cleaning leads at $25 CPL",
  },
  {
    name: "Freeport Industries",
    label: "Industrial Services",
    image: "/images/leadgen/freeport.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$35K" },
      { key: "Leads", value: "890" },
      { key: "CPL", value: "$39.33" },
    ],
    highlight: "890 B2B leads for an industrial services firm",
  },
  // ── NDA clients ────────────────────────────────────────────────
  {
    name: "Law Firm",
    label: "Legal Services",
    image: "/images/leadgen/law-firm.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$22K" },
      { key: "Leads", value: "185" },
      { key: "CPL", value: "$118.92" },
    ],
    highlight: "185 qualified case leads for a competitive legal niche",
  },
  {
    name: "Orthodontics Practice",
    label: "Dental / Orthodontics",
    image: "/images/leadgen/orthodontics.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$28K" },
      { key: "Leads", value: "320" },
      { key: "CPL", value: "$87.50" },
    ],
    highlight: "320 new patient leads for an orthodontics clinic",
  },
  {
    name: "Psychiatry Practice",
    label: "Mental Health",
    image: "/images/leadgen/psychiatry.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$15K" },
      { key: "Leads", value: "290" },
      { key: "CPL", value: "$51.72" },
    ],
    highlight: "290 patient leads for a psychiatry clinic",
  },
  {
    name: "Spine & Pain Clinic",
    label: "Pain Management",
    image: "/images/leadgen/spine-pain.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$19K" },
      { key: "Leads", value: "410" },
      { key: "CPL", value: "$46.34" },
    ],
    highlight: "410 leads for a spine and pain management clinic",
  },
  {
    name: "HVAC Company",
    label: "Home Services",
    image: "/images/leadgen/hvac.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Ad Spend", value: "$25K" },
      { key: "Leads", value: "680" },
      { key: "CPL", value: "$36.76" },
    ],
    highlight: "680 HVAC service leads at $36.76 CPL",
  },
];

export default function LeadGenClients() {
  return (
    <section id="lead-gen" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Lead Generation</span>
          <h2 className={styles.title}>
            Lead Gen Clients I've Built For
          </h2>
          <p className={styles.subtitle}>
            {LEADGEN_CLIENTS.length} businesses across healthcare, legal, home services, and B2B.
            Spend, lead volume, and cost-per-lead.
          </p>
        </div>

        <div className={styles.grid}>
          {LEADGEN_CLIENTS.map((client) => (
            <div key={client.name} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={client.image}
                  alt={client.label}
                  fill
                  className={styles.image}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {client.nda && (
                  <span className={styles.ndaBadge}>NDA Protected</span>
                )}
              </div>

              <div className={styles.body}>
                <div className={styles.cardTop}>
                  <div>
                    <p className={styles.label}>{client.label}</p>
                    <h3 className={styles.name}>{client.name}</h3>
                  </div>
                  <div className={styles.platforms}>
                    {client.platform.map((p) => (
                      <span
                        key={p}
                        className={
                          p === "Meta Ads" ? styles.tagMeta : styles.tagGoogle
                        }
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.metricsRow}>
                  {client.metrics.map((m) => (
                    <div key={m.key} className={styles.metric}>
                      <span className={styles.metricValue}>{m.value}</span>
                      <span className={styles.metricKey}>{m.key}</span>
                    </div>
                  ))}
                </div>

                <p className={styles.highlight}>↗ {client.highlight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
