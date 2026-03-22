import { Link } from "react-router-dom"

export function Footer(){

    return (
        <>
            <footer className="bg-orange border-t border-gray pt-12 pb-8 w-full">
                <div className="container mx-auto px-10">
                    <div className="grid grid-cols-7 gap-5 mb-10">
                        <div className="col-span-4">
                            <Link className="flex gap-2 mb-4 items-center text-xl font-display tracking-[0.05em] text-dark">
                                <div className="bg-teal w-8 h-8 rounded-lg content-center">
                                    <svg viewBox="0 0 24 24" className="w-5 h-5 mx-auto" fill="none" stroke="#f5f0e8" strokeWidth="2.5" strokeLinecap="round">
                                        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                                    </svg>
                                </div>
                                VYASA
                            </Link>
                            <p className="max-w-60 text-muted text-sm leading-6">
                                The doctor's OS for modern Indian healthcare. Built from the ward.
                            </p>
                        </div>
                        <div className="footer-links">
                            <h4 className="text-teal font-semibold uppercase text-xs tracking-[0.1em] mb-5">Platform</h4>
                            <ul>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">OPD Module</Link>
                                </li>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">IPD Module</Link>
                                </li>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">Patient Records</Link>
                                </li>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">Disease Intelligence</Link>
                                </li>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">Pricing</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="footer-links">
                            <h4 className="text-teal font-semibold uppercase text-xs tracking-[0.1em] mb-5">Company</h4>
                            <ul>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">About</Link>
                                </li>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">Pilot Program</Link>
                                </li>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">Blog</Link>
                                </li>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">Contact</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="footer-links">
                            <h4 className="text-teal font-semibold uppercase text-xs tracking-[0.1em] mb-5">Legal</h4>
                            <ul>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">Privacy Policy</Link>
                                </li>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">Terms of Service</Link>
                                </li>
                                <li className="my-2">
                                    <Link className="text-sm text-muted py-2 hover:text-teal">Data Processing</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray pt-10 flex justify-between">
                        <p className="text-muted text-sm">© 2026 Vyasa Integrated Healthcare. All rights reserved.</p>
                        <span className="text-sm font-mono text-muted">vyasahealth.in  ·  </span>
                    </div>
                </div>
            </footer>
        </>
    )
}