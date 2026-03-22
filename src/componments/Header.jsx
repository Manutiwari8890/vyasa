import { NavLink, Link } from "react-router-dom"
import { useState, useEffect } from "react";

export function Header({section}) {

    const [show, setShow] = useState(true);
    const [lastScroll, setLastScroll] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
        const currentScroll = window.scrollY;
        if (currentScroll > lastScroll && currentScroll > 50) {
            setShow(false);
        } else {
            setShow(true);
        }
        setLastScroll(currentScroll);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScroll]);

    const scrollToSection = (ref) => {
        ref.current.scrollIntoView({
            behavior : "smooth",
            block : "start"
        })
    }

    return (
        <>
            <header>
                <nav className={`bg-[#f5f0e8eb] fixed left-1/2 -translate-x-1/2 z-[999] border-b border-gray transition-all duration-300 w-full ease-in-out py-2 min-h-17 content-center sticky-wrapper lg:py-4 xl:py-2 top-0`}>
                    <div className="container mx-auto px-10">
                        <div className={`flex gap-2 items-center justify-between`}>
                            <Link className="flex gap-2 items-center text-xl font-display tracking-[0.05em] text-dark">
                                <div className="bg-teal w-8 h-8 rounded-lg content-center">
                                    <svg viewBox="0 0 24 24" className="w-5 h-5 mx-auto" fill="none" stroke="#f5f0e8" strokeWidth="2.5" strokeLinecap="round">
                                        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                                    </svg>
                                </div>
                                VYASA
                            </Link>
                            <ul className="flex gap-2 items-center">
                                <li>
                                    <button className="text-sm text-muted hover:text-teal py-4 px-3 cursor-pointer" onClick={() => scrollToSection(section[0])}>Problem</button>
                                </li>
                                <li>
                                    <button className="text-sm text-muted hover:text-teal py-4 px-3 cursor-pointer" onClick={() => scrollToSection(section[1])}>Platform</button>
                                </li>
                                <li>
                                    <button className="text-sm text-muted hover:text-teal py-4 px-3 cursor-pointer" onClick={() => scrollToSection(section[2])}>Workflow</button>
                                </li>
                                <li>
                                    <button className="text-sm text-muted hover:text-teal py-4 px-3 cursor-pointer" onClick={() => scrollToSection(section[3])}>Pricing</button>
                                </li>
                                <li>
                                    <button className="text-sm text-muted hover:text-teal py-4 px-3 cursor-pointer" onClick={() => scrollToSection(section[4])}>Pilot</button>
                                </li>
                            </ul>
                            <div className="flex gap-3">
                                <Link to="#" className="text-sm text-muted border border-gray px-5 py-2 rounded-lg hover:bg-teal hover:text-orange">Book Demo</Link>
                                <Link to="#" className="text-sm text-orange bg-teal border border-gray px-5 py-2 rounded-lg hover:bg-muted">Start Free →</Link>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    )
}