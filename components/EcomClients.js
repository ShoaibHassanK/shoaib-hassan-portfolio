"use client";

import Image from "next/image";
import styles from "./EcomClients.module.css";

const ECOM_CLIENTS = [
  // ── Named clients ──────────────────────────────────────────────
  {
    name: "BLD Marine",
    label: "Marine Equipment",
    image: "/work-bld-marine.png",
    nda: false,
    platform: ["Google Ads"],
    currency: "£",
    metrics: [
      { key: "Google Spend/mo", value: "£50K" },
      { key: "Monthly Revenue", value: "£175K" },
      { key: "ROAS", value: "3.5×" },
      { key: "AOV", value: "£245" },
    ],
    highlight: "3.5× blended ROAS on £50K/mo Google spend",
  },
  {
    name: "Red Candy",
    label: "Home Décor & Gifts",
    image: "/work-red-candy.jpg",
    nda: false,
    platform: ["Google Ads"],
    currency: "£",
    metrics: [
      { key: "Google Spend/mo", value: "£80K" },
      { key: "Monthly Revenue", value: "£231K" },
      { key: "ROAS", value: "2.89×" },
      { key: "AOV", value: "£32" },
    ],
    highlight: "£231K/mo revenue driven on a high-volume low-AOV store",
  },
  {
    name: "Pure Raw Honey",
    label: "Health & Wellness",
    image: "/work-pure-raw-honey.png",
    nda: false,
    platform: ["Google Ads", "Meta Ads"],
    currency: "$",
    metrics: [
      { key: "Google Spend/mo", value: "$12K" },
      { key: "Monthly Revenue", value: "$24K" },
      { key: "ROAS", value: "2×" },
      { key: "AOV", value: "$45" },
    ],
    highlight: "2× ROAS scaling a niche health brand on dual channels",
  },
  {
    name: "Swedish Candy Land",
    label: "Specialty Food",
    image: "/work-swedish-candy.png",
    nda: false,
    platform: ["Google Ads"],
    currency: "£",
    metrics: [
      { key: "Google Spend/mo", value: "£35K" },
      { key: "Monthly Revenue", value: "£108.5K" },
      { key: "ROAS", value: "3.1×" },
      { key: "AOV", value: "£28" },
    ],
    highlight: "3.1× ROAS on a pick-n-mix candy Shopify store",
  },
  // ── NDA clients ────────────────────────────────────────────────
  {
    name: "Elderberry Syrup Brand",
    label: "Health Supplements",
    image: "/images/ecom/syrup.jpg",
    nda: true,
    platform: ["Google Ads", "Meta Ads"],
    currency: "$",
    metrics: [
      { key: "Combined Spend/mo", value: "$18K" },
      { key: "Monthly Revenue", value: "$55K" },
      { key: "ROAS", value: "3.1×" },
      { key: "AOV", value: "$42" },
    ],
    highlight: "3.1× ROAS scaling a DTC health supplement on Google + Meta",
  },
  {
    name: "Pond Equipment Brand",
    label: "Outdoor & Aquatics",
    image: "/work-bld-marine.png",
    nda: true,
    platform: ["Google Ads"],
    currency: "$",
    metrics: [
      { key: "Google Spend/mo", value: "$45K" },
      { key: "Monthly Revenue", value: "$140K" },
      { key: "ROAS", value: "3.1×" },
      { key: "AOV", value: "$380" },
    ],
    highlight: "3.1× ROAS on $45K/mo for a high-AOV niche equipment brand",
  },
  {
    name: "Truck Camper Brand",
    label: "Outdoor & Adventure",
    image: "/images/ecom/camper.jpg",
    nda: true,
    platform: ["Google Ads"],
    currency: "$",
    metrics: [
      { key: "Google Spend/mo", value: "$22K" },
      { key: "Monthly Revenue", value: "$66K" },
      { key: "ROAS", value: "3×" },
      { key: "AOV", value: "$650" },
    ],
    highlight: "3× ROAS on a premium inflatable truck camper product",
  },
  {
    name: "Faith-Based Accessories",
    label: "Jewellery & Accessories",
    image: "/images/ecom/christian_jewelry.jpg",
    nda: true,
    platform: ["Google Ads", "Meta Ads"],
    currency: "$",
    metrics: [
      { key: "Combined Spend/mo", value: "$30K" },
      { key: "Monthly Revenue", value: "$93K" },
      { key: "ROAS", value: "3.1×" },
      { key: "AOV", value: "$45" },
    ],
    highlight: "3.1× ROAS scaling a values-driven accessories brand",
  },
  {
    name: "Candles Brand",
    label: "Home & Lifestyle",
    image: "/images/ecom/candles.jpg",
    nda: true,
    platform: ["Google Ads"],
    currency: "$",
    metrics: [
      { key: "Google Spend/mo", value: "$8K" },
      { key: "Monthly Revenue", value: "$22.4K" },
      { key: "ROAS", value: "2.8×" },
      { key: "AOV", value: "$65" },
    ],
    highlight: "2.8× ROAS on a premium home fragrance brand",
  },
  {
    name: "Estate Jewelry Brand",
    label: "Luxury Jewellery",
    image: "/images/ecom/second_hand_jewelry.jpg",
    nda: true,
    platform: ["Meta Ads"],
    currency: "$",
    metrics: [
      { key: "Meta Spend/mo", value: "$15K" },
      { key: "Monthly Revenue", value: "$37.5K" },
      { key: "ROAS", value: "2.5×" },
      { key: "AOV", value: "$450" },
    ],
    highlight: "2.5× ROAS selling 1-of-1 estate pieces via Meta Ads",
  },
  {
    name: "Diamond Jewelry Brand",
    label: "Fine Jewellery",
    image: "/images/ecom/engagement_ring.jpg",
    nda: true,
    platform: ["Google Ads", "Meta Ads"],
    currency: "$",
    metrics: [
      { key: "Combined Spend/mo", value: "$20K" },
      { key: "Monthly Revenue", value: "$62K" },
      { key: "ROAS", value: "3.1×" },
      { key: "AOV", value: "$3,500" },
    ],
    highlight: "3.1× ROAS on a high-ticket engagement ring brand",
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
            Monthly spend figures. All ROAS is blended.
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
