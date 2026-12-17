"use client";

import { useState } from "react";
import Image from "next/image";
import CountText from "./CountText";
import styles from "./EcomClients.module.css";

const ECOM_CLIENTS = [
  // ── Named clients ──────────────────────────────────────────────
  {
    name: "BLD Marine",
    label: "Marine Equipment",
    image: "/work-bld-marine.png",
    nda: false,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "G: $11K · M: $4K" },
      { key: "Annual Revenue", value: "$7M" },
      { key: "MER (Blended ROAS)", value: "17×" },
      { key: "AOV", value: "$970" },
      { key: "CAC", value: "$145" },
    ],
    highlight: "25% decrease in blended CAC · 35% increase in ROAS",
  },
  {
    name: "Red Candy",
    label: "Home Décor & Gifts",
    image: "/work-red-candy.jpg",
    nda: false,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "£2,500" },
      { key: "Annual Revenue", value: "£350K" },
      { key: "MER (Blended ROAS)", value: "2.9×" },
      { key: "AOV", value: "£71" },
      { key: "CAC", value: "£25" },
    ],
    highlight: "Maintained ROAS floor above 2.9× on a high-volume low-AOV store",
  },
  {
    name: "Pure Raw Honey",
    label: "Health & Wellness",
    image: "/work-pure-raw-honey.png",
    nda: false,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "G: $2K · M: $1.5K" },
      { key: "Annual Revenue", value: "$275K" },
      { key: "MER (Blended ROAS)", value: "2×" },
      { key: "AOV", value: "$54" },
      { key: "CAC", value: "$27" },
    ],
    highlight: "2× ROAS scaling a niche health brand on Google + Meta",
  },
  {
    name: "Swedish Candy Land",
    label: "Specialty Food",
    image: "/work-swedish-candy.png",
    nda: false,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "G: $15K · M: $35K" },
      { key: "Annual Revenue", value: "$1.5M" },
      { key: "MER (Blended ROAS)", value: "6.5×" },
      { key: "AOV", value: "$61" },
      { key: "CAC", value: "$10" },
    ],
    highlight: "6.5× blended ROAS on a pick-n-mix candy Shopify store",
  },
  // ── NDA clients ────────────────────────────────────────────────
  {
    name: "Fish Farm Brand",
    label: "Outdoor & Aquatics",
    image: "/images/ecom/fish_farm.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$3,000" },
      { key: "Annual Revenue", value: "$800K" },
      { key: "MER (Blended ROAS)", value: "7×" },
      { key: "AOV", value: "$249" },
      { key: "CAC", value: "$32" },
    ],
    highlight: "20% increase in ROAS · reduced CAC on a niche aquatics brand",
  },
  {
    name: "Elderberry Syrup Brand",
    label: "Health Supplements",
    image: "/images/ecom/syrup.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$2,500" },
      { key: "Annual Revenue", value: "$325K" },
      { key: "MER (Blended ROAS)", value: "2.9×" },
      { key: "AOV", value: "$65" },
      { key: "CAC", value: "$37" },
    ],
    highlight: "New vs. returning customer segmentation · 30% decrease in new customer CAC",
  },
  {
    name: "Truck Camper Brand",
    label: "Outdoor & Adventure",
    image: "/images/ecom/camper.jpg",
    nda: true,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "G: $5K · M: $5K" },
      { key: "Annual Revenue", value: "$1.5M" },
      { key: "MER (Blended ROAS)", value: "6.5×" },
      { key: "AOV", value: "$1,820" },
      { key: "CAC", value: "$280" },
    ],
    highlight: "30% increase in sales on a premium inflatable truck camper",
  },
  {
    name: "Faith-Based Accessories",
    label: "Jewellery & Accessories",
    image: "/images/ecom/christian_jewelry.jpg",
    nda: true,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "G: $20K · M: $40K" },
      { key: "Annual Revenue", value: "$1.25M" },
      { key: "MER (Blended ROAS)", value: "2.65×" },
      { key: "AOV", value: "$90" },
      { key: "CAC", value: "$35" },
    ],
    highlight: "25% decrease in CAC · revenue growth on a values-driven accessories brand",
  },
  {
    name: "Candles Brand",
    label: "Home & Lifestyle",
    image: "/images/ecom/candles.jpg",
    nda: true,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "G: $3K · M: $10K" },
      { key: "Annual Revenue", value: "$300K" },
      { key: "MER (Blended ROAS)", value: "1.9×" },
      { key: "AOV", value: "$78" },
      { key: "CAC", value: "$42" },
    ],
    highlight: "20% increase in new customer acquisition on a premium candle brand",
  },
  {
    name: "Estate Jewelry Brand",
    label: "Luxury Jewellery",
    image: "/images/ecom/second_hand_jewelry.jpg",
    nda: true,
    platform: ["Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$15,000" },
      { key: "Annual Revenue", value: "$550K" },
      { key: "MER (Blended ROAS)", value: "3.3×" },
      { key: "AOV", value: "$1,215" },
      { key: "CAC", value: "$370" },
    ],
    highlight: "35% increase in new customer acquisition selling 1-of-1 estate pieces",
  },
  {
    name: "Diamond Jewelry Brand",
    label: "Fine Jewellery",
    image: "/images/ecom/engagement_ring.jpg",
    nda: true,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "G: $15K · M: $20K" },
      { key: "MER (Blended ROAS)", value: "3.1×" },
      { key: "AOV", value: "$1,710" },
      { key: "CAC", value: "$545" },
    ],
    highlight: "30% increase in new customer acquisition on a high-ticket engagement ring brand",
  },
];

const ECOM_FILTERS = ["All", "Jewellery", "Health & Wellness", "Home & Lifestyle", "Specialty Food", "Outdoor & Adventure", "Marine Equipment"];

export default function EcomClients() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? ECOM_CLIENTS
    : ECOM_CLIENTS.filter((c) => {
        if (activeFilter === "Jewellery") return c.label.toLowerCase().includes("jewel") || c.label.toLowerCase().includes("jewelry");
        if (activeFilter === "Health & Wellness") return c.label.toLowerCase().includes("health") || c.label.toLowerCase().includes("supplement");
        if (activeFilter === "Home & Lifestyle") return c.label.toLowerCase().includes("home") || c.label.toLowerCase().includes("candle") || c.label.toLowerCase().includes("décor");
        if (activeFilter === "Specialty Food") return c.label.toLowerCase().includes("food") || c.label.toLowerCase().includes("candy") || c.label.toLowerCase().includes("honey");
        if (activeFilter === "Outdoor & Adventure") return c.label.toLowerCase().includes("outdoor") || c.label.toLowerCase().includes("aquatic") || c.label.toLowerCase().includes("camper");
        if (activeFilter === "Marine Equipment") return c.label.toLowerCase().includes("marine");
        return true;
      });

  return (
    <section id="ecommerce" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Ecommerce Brands I've Scaled
          </h2>
          <p className={styles.subtitle}>
            {ECOM_CLIENTS.length} brands across UK and US markets, on Google Ads, Meta Ads, or both.
            Monthly spend shown. ROAS is blended, so it equals MER: total revenue divided by total ad spend. Annual revenue is the whole business.
          </p>
        </div>

        <div className={styles.filterRow}>
          {ECOM_FILTERS.map((f) => (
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
                          p === "Meta Ads"
                            ? styles.tagMeta
                            : styles.tagGoogle
                        }
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.metricsGrid}>
                  {client.metrics.map((m) => (
                    <div key={m.key} className={styles.metric}>
                      <span className={styles.metricValue}><CountText text={m.value} /></span>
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
