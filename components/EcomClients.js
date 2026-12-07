"use client";

import Image from "next/image";
import styles from "./EcomClients.module.css";

// MER = total monthly ad spend / (annual revenue / 12)
// Shown as a benchmark — how much of monthly revenue goes to ads
function calcMER(monthlySpend, annualRevenue) {
  const monthlyRev = annualRevenue / 12;
  return ((monthlySpend / monthlyRev) * 100).toFixed(1);
}

const ECOM_CLIENTS = [
  // ── Named clients ──────────────────────────────────────────────
  {
    name: "BLD Marine",
    label: "Marine Equipment",
    image: "/work-bld-marine.png",
    nda: false,
    platform: ["Google Ads", "Meta Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$15K ($11K+$4K)" },
      { key: "Annual Revenue", value: "$7M" },
      { key: "Blended ROAS", value: "17×" },
      { key: "AOV", value: "$970" },
      { key: "CAC", value: "$145" },
      { key: "MER", value: `${calcMER(15000, 7000000)}%` },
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
      { key: "Blended ROAS", value: "2.9×" },
      { key: "AOV", value: "£71" },
      { key: "CAC", value: "£25" },
      { key: "MER", value: `${calcMER(2500, 350000)}%` },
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
      { key: "Monthly Spend", value: "$3,500 ($2K+$1.5K)" },
      { key: "Annual Revenue", value: "$275K" },
      { key: "Blended ROAS", value: "2×" },
      { key: "AOV", value: "$54" },
      { key: "CAC", value: "$27" },
      { key: "MER", value: `${calcMER(3500, 275000)}%` },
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
      { key: "Monthly Spend", value: "$50K ($15K+$35K)" },
      { key: "Annual Revenue", value: "$1.5M" },
      { key: "Blended ROAS", value: "6.5×" },
      { key: "AOV", value: "$61" },
      { key: "CAC", value: "$10" },
      { key: "MER", value: `${calcMER(50000, 1500000)}%` },
    ],
    highlight: "6.5× blended ROAS on a pick-n-mix candy Shopify store",
  },
  // ── NDA clients ────────────────────────────────────────────────
  {
    name: "Fish Farm Brand",
    label: "Outdoor & Aquatics",
    image: "/images/ecom/syrup.jpg",
    nda: true,
    platform: ["Google Ads"],
    metrics: [
      { key: "Monthly Spend", value: "$3,000" },
      { key: "Annual Revenue", value: "$800K" },
      { key: "Blended ROAS", value: "7×" },
      { key: "AOV", value: "$249" },
      { key: "CAC", value: "$32" },
      { key: "MER", value: `${calcMER(3000, 800000)}%` },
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
      { key: "Blended ROAS", value: "2.9×" },
      { key: "AOV", value: "$65" },
      { key: "CAC", value: "$37" },
      { key: "MER", value: `${calcMER(2500, 325000)}%` },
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
      { key: "Monthly Spend", value: "$10K ($5K+$5K)" },
      { key: "Annual Revenue", value: "$1.5M" },
      { key: "Blended ROAS", value: "6.5×" },
      { key: "AOV", value: "$1,820" },
      { key: "CAC", value: "$280" },
      { key: "MER", value: `${calcMER(10000, 1500000)}%` },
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
      { key: "Monthly Spend", value: "$60K ($20K+$40K)" },
      { key: "Annual Revenue", value: "$1.25M" },
      { key: "Blended ROAS", value: "2.65×" },
      { key: "AOV", value: "$90" },
      { key: "CAC", value: "$35" },
      { key: "MER", value: `${calcMER(60000, 1250000)}%` },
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
      { key: "Monthly Spend", value: "$13K ($3K+$10K)" },
      { key: "Annual Revenue", value: "$300K" },
      { key: "Blended ROAS", value: "1.9×" },
      { key: "AOV", value: "$78" },
      { key: "CAC", value: "$42" },
      { key: "MER", value: `${calcMER(13000, 300000)}%` },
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
      { key: "Blended ROAS", value: "3.3×" },
      { key: "AOV", value: "$1,215" },
      { key: "CAC", value: "$370" },
      { key: "MER", value: `${calcMER(15000, 550000)}%` },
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
      { key: "Monthly Spend", value: "$35K ($15K+$20K)" },
      { key: "Annual Revenue", value: "N/A" },
      { key: "Blended ROAS", value: "3.1×" },
      { key: "AOV", value: "$1,710" },
      { key: "CAC", value: "$545" },
      { key: "MER", value: "N/A" },
    ],
    highlight: "30% increase in new customer acquisition on a high-ticket engagement ring brand",
  },
];

export default function EcomClients() {
  return (
    <section id="ecommerce" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Ecommerce</span>
          <h2 className={styles.title}>
            Ecommerce Brands I've Scaled
          </h2>
          <p className={styles.subtitle}>
            {ECOM_CLIENTS.length} brands across UK &amp; US markets — Google Ads, Meta Ads, and both.
            Monthly spend shown. All ROAS is blended. Annual revenue = whole business.
          </p>
        </div>

        <div className={styles.grid}>
          {ECOM_CLIENTS.map((client) => (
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
