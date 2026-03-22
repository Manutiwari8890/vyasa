import { useEffect, useRef, useState } from "react";

export function NumberCard({values}){
    const ref = useRef(null);
    const [start, setStart] = useState(false);
    const [count, setCount] = useState(0);
    
     const target = values?.number; // final number

    useEffect(() => {
        const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
            setStart(true);
            observer.disconnect(); // run only once
            }
        },
        { threshold: 0.5 }
        );

        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!start) return;

        let current = 0;
        const increment = target / 100;

        const interval = setInterval(() => {
        current += increment;

        if (current >= target) {
            setCount(target);
            clearInterval(interval);
        } else {
            setCount(Math.floor(current));
        }
        }, 20);

        return () => clearInterval(interval);
    }, [start]);

    return (
        <>
            <div className="px-6 py-8 bg-surface hover:bg-surface2" ref={ref}>
                <h4 className="text-5xl text-teal font-display mb-2">{isNaN(count) ? values?.number : "~" + count + "%"}</h4>
                <p className="text-xs text-teal font-mono mb-6">{values?.short}</p>
                <h5 className="text-base text-dark font-semibold mb-2">{values?.title}</h5>
                <p className="text-muted text-sm leading-6">{values?.desc}</p>
            </div>
        </>
    )
}