"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./LeadGenClients.module.css";

const LEADGEN_CLIENTS = [
  // ── Named clients ──────────────────────────────────────────────
  {
    name: "Nao Medical",
    label: "Multi-Location Healthcare",
    image: "/images/leadgen/nao-medical.jpg",
    nda: false,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "G: $50K · M: $5K" },
      { key: "Cost Per Patient", value: "$62" },
      { key: "Avg Ticket", value: "$175" },
      { key: "Blended ROAS", value: "3×" },
    ],
    highlight: "35% decrease in cost per conversion",
  },
  {
    name: "Guardian Storage",
    label: "Self-Storage",
    image: "/images/leadgen/guardian-storage.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$12,000" },
      { key: "Cost Per Lead", value: "$42" },
      { key: "CAC", value: "$126" },
      { key: "Avg Ticket", value: "$350" },
    ],
    highlight: "CPL down 15% · lead volume up 25%",
  },
  {
    name: "Al-Mamourah Tailoring",
    label: "Luxury Tailoring",
    image: "/images/leadgen/al-mamourah.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$2,000" },
      { key: "Cost Per Lead", value: "$42" },
      { key: "Avg Ticket", value: "$1,500" },
    ],
    highlight: "Lead volume increased by 45%",
  },
  {
    name: "Maid in the Shade",
    label: "Home Cleaning",
    image: "/images/leadgen/cleaning.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$3,000" },
      { key: "Cost Per Lead", value: "$46" },
      { key: "Avg Ticket", value: "$450" },
    ],
    highlight: "Leads increased by 20%",
  },
  {
    name: "Freeport Industries",
    label: "Industrial B2B",
    image: "/images/leadgen/freeport.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$2,500" },
      { key: "Cost Per Lead", value: "$285" },
      { key: "Avg Ticket", value: "$800K" },
    ],
    highlight: "10% month-on-month lead volume increase",
  },
  // ── NDA clients ────────────────────────────────────────────────
  {
    name: "Law Firm",
    label: "Legal Services",
    image: "/images/leadgen/law-firm.jpg",
    nda: true,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "G: $30K · M: $3K" },
      { key: "Cost Per Lead", value: "$865" },
      { key: "Avg Ticket", value: "$30,000" },
    ],
    highlight: "30% more confirmed clients in 4 months from paid ads",
  },
  {
    name: "Orthodontics Practice",
    label: "Dental / Orthodontics",
    image: "/images/leadgen/orthodontics.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$6,000" },
      { key: "Cost Per Lead", value: "$280" },
      { key: "Avg Ticket", value: "$4,000" },
    ],
    highlight: "Lead volume increased by 15%",
  },
  {
    name: "Psychiatry Practice",
    label: "Mental Health",
    image: "/images/leadgen/psychiatry.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$10,000" },
      { key: "Cost Per Lead", value: "$45" },
      { key: "Avg Ticket", value: "$250" },
    ],
    highlight: "Lead volume increased by 25%",
  },
  {
    name: "Spine & Pain Clinic",
    label: "Pain Management",
    image: "/images/leadgen/spine-pain.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$3,000" },
      { key: "Cost Per Lead", value: "$35" },
      { key: "Avg Ticket", value: "$350" },
    ],
    highlight: "Lead volume increased by 30%",
  },
  {
    name: "HVAC Company",
    label: "Home Services",
    image: "/images/leadgen/hvac.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$5,000" },
      { key: "Cost Per Lead", value: "$275" },
      { key: "Avg Ticket", value: "$11,500" },
    ],
    highlight: "Lead volume increased by 5% month-on-month",
  },
];

const LEADGEN_FILTERS = ["All", "Healthcare", "Legal", "Home Services", "B2B", "Dental"];

export default function LeadGenClients() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? LEADGEN_CLIENTS
    : LEADGEN_CLIENTS.filter((c) => {
        const l = c.label.toLowerCase();
        if (activeFilter === "Healthcare") return l.includes("health") || l.includes("medical") || l.includes("psychiatry") || l.includes("pain") || l.includes("spine");
        if (activeFilter === "Legal") return l.includes("legal");
        if (activeFilter === "Home Services") return l.includes("cleaning") || l.includes("hvac") || l.includes("home");
        if (activeFilter === "B2B") return l.includes("b2b") || l.includes("industrial") || l.includes("storage");
        if (activeFilter === "Dental") return l.includes("dental") || l.includes("orthodont");
        return true;
      });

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
            Monthly spend, cost per lead, and average ticket size.
          </p>
        </div>

        <div className={styles.filterRow}>
          {LEADGEN_FILTERS.map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${activeFilter === f ? styles.filterActive : ""}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((client) => (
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
