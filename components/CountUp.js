"use client";

import { useEffect, useRef, useState } from "react";

// Counts from 0 to `to` once, when scrolled into view. Final value is the server-rendered default.
export default function CountUp({ to, prefix = "", suffix = "", decimals = 0, commas = false, duration = 1400 }) {
    const ref = useRef(null);
    const [value, setValue] = useState(to);

    useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let frame;
        const io = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            io.disconnect();
            const start = performance.now();
            const tick = (now) => {
                const t = Math.min((now - start) / duration, 1);
                setValue(to * (1 - Math.pow(1 - t, 3)));
                if (t < 1) frame = requestAnimationFrame(tick);
            };
            setValue(0);
            frame = requestAnimationFrame(tick);
        }, { threshold: 0.6 });
        io.observe(el);
        return () => { io.disconnect(); cancelAnimationFrame(frame); };
    }, [to, duration]);

    return <span ref={ref}>{prefix}{commas ? value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : value.toFixed(decimals)}{suffix}</span>;
}
