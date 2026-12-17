"use client";

import CountUp from "./CountUp";

// Animates the one number inside a metric string like "$7M", "17×" or "£2,500". Strings with several numbers stay static.
export default function CountText({ text }) {
    const nums = text.match(/\d[\d,]*\.?\d*/g);
    if (!nums || nums.length !== 1) return <>{text}</>;
    const raw = nums[0];
    const i = text.indexOf(raw);
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    return (
        <CountUp
            to={parseFloat(raw.replace(/,/g, ""))}
            prefix={text.slice(0, i)}
            suffix={text.slice(i + raw.length)}
            decimals={decimals}
            commas={raw.includes(",")}
            duration={1000}
        />
    );
}
