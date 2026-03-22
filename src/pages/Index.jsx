import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { NumberCard } from "../componments/NumberCard"
import { ServiceCard } from "../componments/ServiceCard"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FeatureCard } from "../componments/FeatureCard";
import { WorkCard } from "../componments/WorkCard";


export function Index({section}){

    return (
        <>
            <section className="mt-17 bg-orange py-15 relative">
                <div className="container px-10 mx-auto">
                    <div className="grid-columns absolute"></div>
                    <div className="w-full h-full absolute left-0 -top-3 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(26,107,60,0.1)_0%,transparent_60%),radial-gradient(ellipse_40%_40%_at_80%_80%,rgba(26,107,60,0.06)_0%,transparent_50%)]"></div>
                    <div className="relative z-2 text-center">
                        <div className="bg-teal-dim border border-[#3ecf8e4d] rounded-full px-4 py-2 w-max mx-auto text-xs text-teal font-mono mb-5"><span className="inline-block w-1.5 h-1.5 mr-2 animate-ping bg-teal rounded-full"></span>Introducing VYASA Platform</div>
                        <h2 className="text-8xl font-[400] font-display text-dark leading-25">Run Your Clinic. <br/>Not Your <em className="text-teal">Paperwork</em>.</h2>
                        <p className="max-w-2/5 text-base text-teal leading-7 mt-10 mx-auto">Digital OPD, patient records, WhatsApp prescriptions, and disease intelligence — built for Indian doctors by an AIIMS doctor.</p>
                        <div className="flex gap-6 my-10 justify-center items-center">
                            <Link to="#" className="text-base font-semibold text-orange flex gap-2 items-center bg-teal border border-gray px-7 py-3 rounded-xl hover:bg-[#155c30] hover:-translate-y-1 hover:shadow-lg hover:shadow-teal/20">
                                Start Free — No Card Needed 
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"></path></svg>
                            </Link>
                            <Link to="#" className="text-base text-dark border border-gray px-7 py-3 rounded-xl hover:bg-teal-glow hover:border-teal hover:text-teal">Watch 2-min Demo</Link>
                        </div>
                        <ul className="flex gap-8 flex-wrap text-sm justify-center text-muted items-center">
                            <li><span className="inline-block mr-2 w-2 h-2 bg-teal rounded-full"></span> Built by a doctor, for doctors</li>
                            <li className="px-8 border-x-1 border-gray"><span className="inline-block mr-2 w-2 h-2 bg-teal rounded-full"></span> Deployed in a primary care setup, Uttarakhand</li>
                            <li><span className="inline-block mr-2 w-2 h-2 bg-teal rounded-full"></span> Data hosted in India</li>
                        </ul>
                    </div>
                </div>
            </section>
            <section className="bg-linear-to-b from-[#f5f0e8] to-[#ede7d9] py-15 relative" ref={section[0]}>
                <div className="container px-10 mx-auto">
                    <div className="max-w-3/4 mb-12">
                        <p className="text-teal uppercase text-xs mb-4 tracking-[0.1em] font-mono">The Problem</p>
                        <h2 className="text-[48px] font-[400] font-display text-dark leading-15 mb-4">Indian Doctors Are Running <br/>Modern Practices on Paper</h2>
                        <p className="text-muted text-base max-w-140 leading-7">The tools exist elsewhere. They just weren't built for how you actually practice medicine in India.</p>
                    </div>
                    <div className="grid grid-cols-4 bg-gray border border-gray rounded-3xl divide-x divide-gray overflow-hidden">
                        <NumberCard values={{number: 65, short : "OF HEALTH FACILITIES ¹", title : "Fragmented Records", desc : "Of Indian health facilities are not digitised — concentrated in large urban hospitals. Small clinics and PHCs are largely paper-based."}} />
                        <NumberCard values={{number: 47, short : "OF NCD PATIENTS ²", title : "Follow-up Loss", desc : "Of hypertension and diabetes patients were lost to follow-up at 6 months in a north India PHC study — no system to track or remind them."}} />
                        <NumberCard values={{number: 24, short : "OF WORKING HOURS ³", title : "Administrative Burden", desc : "Of a physician's working hours lost to administrative tasks — time that should go to patients, not paperwork."}} />
                        <NumberCard values={{number: "Most", short : "SMALL CLINICS & TEAMS", title : "Communication Gap", desc : "Small Indian clinics and nursing homes have no structured care-team communication layer. WhatsApp groups are not a clinical system."}} />
                    </div>
                    <div className="bg-[#b43c3c0a] px-8 py-6 mt-10 border border-[#b43c3c33] rounded-xl flex items-center gap-6">
                        <div className="icon w-12 h-12 rounded-lg content-center bg-[#b43c3c14] text-[#b43c3c]">
                            <svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" className="w-6 h-6 mx-auto"><path d="M13.5,10.5v5c0,.83-.67,1.5-1.5,1.5s-1.5-.67-1.5-1.5v-5c0-.83,.67-1.5,1.5-1.5s1.5,.67,1.5,1.5Zm-1.5,8.5c-.83,0-1.5,.67-1.5,1.5s.67,1.5,1.5,1.5,1.5-.67,1.5-1.5-.67-1.5-1.5-1.5Zm11.05-4.19L15.31,2.73c-.75-1.08-1.99-1.73-3.31-1.73s-2.56,.65-3.34,1.78L.99,14.76c-1.09,1.56-1.29,3.45-.52,4.92,.77,1.48,2.34,2.32,4.32,2.32h1.72c.83,0,1.5-.67,1.5-1.5s-.67-1.5-1.5-1.5h-1.72c-.48,0-1.33-.09-1.66-.71-.25-.48-.13-1.17,.35-1.87L11.15,4.44c.28-.4,.69-.44,.85-.44s.57,.04,.82,.39l7.74,12.08c.45,.64,.57,1.34,.32,1.82-.32,.62-1.18,.71-1.66,.71h-1.72c-.83,0-1.5,.67-1.5,1.5s.67,1.5,1.5,1.5h1.72c1.97,0,3.55-.85,4.32-2.32,.77-1.47,.57-3.36-.48-4.87Z" fill="currentColor" /></svg>
                        </div>
                        <p className="text-base leading-7 text-[#7a4a4a] flex-1">
                            <strong>Existing HMS software is built for large hospitals with IT teams.</strong> Solo doctors and small clinics are left managing WhatsApp groups, Excel sheets, and three different apps — none of which talk to each other. Vyasa is what you wish existed when you were seeing 80 patients a day.
                        </p>
                    </div>
                    <div className="bg-orange border border-gray rounded-xl p-6 mt-10">
                        <p className="text-xs text-muted font-momo mb-3">REFERENCES</p>
                        <p className="text-xs text-muted mb-2">¹ EMR adoption in India: ~35% of hospitals have implemented EMR, majority being large private urban hospitals. Source: Healthcare IT adoption report, India, 2023–24.</p>
                        <p className="text-xs text-muted mb-2">² Krishnan A et al. "Follow-up of patients with NCD in primary care, north India." ICMR-NCD study, Ballabgarh, Haryana — ~47–49% of hypertension/diabetes patients lost to follow-up at 6 months. PMC indexed.</p>
                        <p className="text-xs text-muted mb-2">³ Sinsky C et al. "Allocation of Physician Time in Ambulatory Practice." Annals of Internal Medicine, 2016. Physicians spend ~24% of working time on administrative/EHR tasks.</p>
                    </div>
                </div>
            </section>
            <section className="bg-orange py-15 relative border-t border-gray">
                <div className="container px-10 mx-auto">
                    <div className="grid grid-cols-2 gap-18">
                        <div className="content-center">
                            <div className="border border-gray rounded-4xl overflow-hidden">
                                <div className="img overflow-hidden w-full h-77 bg-gradient-to-r from-[#d4e8d8] to-[#b8d4be]">
                                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMzYwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjM2MCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJnR3JhZCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNjOGRmYzg7c3RvcC1vcGFjaXR5OjEiIC8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2E4YzhhODtzdG9wLW9wYWNpdHk6MSIgLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9InNraW5HcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjAlIiB5Mj0iMTAwJSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNjNjg2NDI7c3RvcC1vcGFjaXR5OjEiIC8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2I1NzYzYTtzdG9wLW9wYWNpdHk6MSIgLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImphY2tldEdyYWQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojOGE5YWE4O3N0b3Atb3BhY2l0eToxIiAvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM2YTdhODg7c3RvcC1vcGFjaXR5OjEiIC8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGNsaXBQYXRoIGlkPSJjaXJjbGVDbGlwIj4KICAgICAgPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTUwIiByPSIxNTAiLz4KICAgIDwvY2xpcFBhdGg+CiAgPC9kZWZzPgogIAogIDwhLS0gQmFja2dyb3VuZCAtLT4KICA8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjM2MCIgZmlsbD0idXJsKCNiZ0dyYWQpIi8+CiAgCiAgPCEtLSBCb2R5IC8gSmFja2V0IC0tPgogIDxlbGxpcHNlIGN4PSIxNTAiIGN5PSIzNDAiIHJ4PSIxMTAiIHJ5PSI4MCIgZmlsbD0iIzZhN2E4OCIvPgogIDwhLS0gSmFja2V0IGxhcGVscyAtLT4KICA8cGF0aCBkPSJNMTEwLDI2MCBMMTMwLDMxMCBMMTUwLDI5MCBMMTcwLDMxMCBMMTkwLDI2MCBRMTc1LDI0MCAxNjUsMjMwIEwxNTAsMjUwIEwxMzUsMjMwIFExMjUsMjQwIDExMCwyNjBaIiBmaWxsPSIjN2E4YTk4Ii8+CiAgPCEtLSBJbm5lciBzaGlydC9ibGFjayAtLT4KICA8cGF0aCBkPSJNMTMwLDI2MCBMMTUwLDI4MCBMMTcwLDI2MCBMMTY1LDI0MCBMMTUwLDI1MCBMMTM1LDI0MFoiIGZpbGw9IiMyYTJhMmEiLz4KICA8IS0tIEphY2tldCBib2R5IGxlZnQgLS0+CiAgPHBhdGggZD0iTTYwLDMyMCBRNzAsMjcwIDExMCwyNTUgTDEzMCwzMTAgUTk1LDMxMCA3NSwzNDBaIiBmaWxsPSIjN2E4YTk4Ii8+CiAgPCEtLSBKYWNrZXQgYm9keSByaWdodCAtLT4KICA8cGF0aCBkPSJNMjQwLDMyMCBRMjMwLDI3MCAxOTAsMjU1IEwxNzAsMzEwIFEyMDUsMzEwIDIyNSwzNDBaIiBmaWxsPSIjN2E4YTk4Ii8+CiAgPCEtLSBKYWNrZXQgc2VhbSBkZXRhaWxzIC0tPgogIDxwYXRoIGQ9Ik0xMTIsMjU4IFExMDAsMjcwIDk1LDI5MCIgc3Ryb2tlPSIjNWE2YTc4IiBzdHJva2Utd2lkdGg9IjEuNSIgZmlsbD0ibm9uZSIvPgogIDxwYXRoIGQ9Ik0xODgsMjU4IFEyMDAsMjcwIDIwNSwyOTAiIHN0cm9rZT0iIzVhNmE3OCIgc3Ryb2tlLXdpZHRoPSIxLjUiIGZpbGw9Im5vbmUiLz4KICAKICA8IS0tIE5lY2sgLS0+CiAgPHJlY3QgeD0iMTM1IiB5PSIyMTUiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCIgcng9IjUiIGZpbGw9InVybCgjc2tpbkdyYWQpIi8+CiAgCiAgPCEtLSBIZWFkIC0tPgogIDxlbGxpcHNlIGN4PSIxNTAiIGN5PSIxNjUiIHJ4PSI2MiIgcnk9IjY4IiBmaWxsPSJ1cmwoI3NraW5HcmFkKSIvPgogIAogIDwhLS0gSGFpciAtIHNob3J0IGJsYWNrIGhhaXIgLS0+CiAgPGVsbGlwc2UgY3g9IjE1MCIgY3k9IjEwNSIgcng9IjYyIiByeT0iMzUiIGZpbGw9IiMxYTFhMWEiLz4KICA8cGF0aCBkPSJNODgsMTQwIFE4NSwxMTAgOTUsOTUgUTExMCw4MCAxNTAsNzggUTE5MCw3OCAyMDUsOTUgUTIxNSwxMTAgMjEyLDE0MCIgZmlsbD0iIzFhMWExYSIvPgogIDwhLS0gSGFpciBzaWRlIC0tPgogIDxwYXRoIGQ9Ik04OCwxNDUgUTg0LDEzMCA4OCwxMTgiIHN0cm9rZT0iIzFhMWExYSIgc3Ryb2tlLXdpZHRoPSI4IiBmaWxsPSJub25lIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KICA8cGF0aCBkPSJNMjEyLDE0NSBRMjE2LDEzMCAyMTIsMTE4IiBzdHJva2U9IiMxYTFhMWEiIHN0cm9rZS13aWR0aD0iOCIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgCiAgPCEtLSBCZWFyZCAvIHN0dWJibGUgLS0+CiAgPHBhdGggZD0iTTEwOCwxOTAgUTExMCwyMTAgMTUwLDIxOCBRMTkwLDIxMCAxOTIsMTkwIFExNzUsMjAwIDE1MCwyMDIgUTEyNSwyMDAgMTA4LDE5MFoiIGZpbGw9IiM4YTVhMmEiIG9wYWNpdHk9IjAuNSIvPgogIAogIDwhLS0gRXllYnJvd3MgLS0+CiAgPHBhdGggZD0iTTExNSwxNDggUTEyOCwxNDMgMTM4LDE0NiIgc3Ryb2tlPSIjMmExYTBhIiBzdHJva2Utd2lkdGg9IjMuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPHBhdGggZD0iTTE2MiwxNDYgUTE3MiwxNDMgMTg1LDE0OCIgc3Ryb2tlPSIjMmExYTBhIiBzdHJva2Utd2lkdGg9IjMuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgCiAgPCEtLSBFeWVzIHdpdGggZ2xhc3NlcyAtLT4KICA8IS0tIEdsYXNzZXMgZnJhbWUgbGVmdCAtLT4KICA8cmVjdCB4PSIxMDgiIHk9IjE1MyIgd2lkdGg9IjM2IiBoZWlnaHQ9IjI2IiByeD0iOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2EyYTFhIiBzdHJva2Utd2lkdGg9IjIuNSIvPgogIDxyZWN0IHg9IjE1NiIgeT0iMTUzIiB3aWR0aD0iMzYiIGhlaWdodD0iMjYiIHJ4PSI4IiBmaWxsPSJub25lIiBzdHJva2U9IiMzYTJhMWEiIHN0cm9rZS13aWR0aD0iMi41Ii8+CiAgPCEtLSBHbGFzc2VzIGJyaWRnZSAtLT4KICA8cGF0aCBkPSJNMTQ0LDE2MyBMMTU2LDE2MyIgc3Ryb2tlPSIjM2EyYTFhIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz4KICA8IS0tIEdsYXNzZXMgYXJtcyAtLT4KICA8cGF0aCBkPSJNMTA4LDE2MyBROTUsMTYzIDkwLDE2MCIgc3Ryb2tlPSIjM2EyYTFhIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz4KICA8cGF0aCBkPSJNMTkyLDE2MyBRMjA1LDE2MyAyMTAsMTYwIiBzdHJva2U9IiMzYTJhMWEiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIvPgogIDwhLS0gRXllYmFsbHMgLS0+CiAgPGNpcmNsZSBjeD0iMTI2IiBjeT0iMTY0IiByPSI4IiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC45Ii8+CiAgPGNpcmNsZSBjeD0iMTc0IiBjeT0iMTY0IiByPSI4IiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC45Ii8+CiAgPCEtLSBQdXBpbHMgLS0+CiAgPGNpcmNsZSBjeD0iMTI3IiBjeT0iMTY1IiByPSI0LjUiIGZpbGw9IiMyYTFhMGEiLz4KICA8Y2lyY2xlIGN4PSIxNzUiIGN5PSIxNjUiIHI9IjQuNSIgZmlsbD0iIzJhMWEwYSIvPgogIDwhLS0gRXllIHNoaW5lIC0tPgogIDxjaXJjbGUgY3g9IjEyOSIgY3k9IjE2MyIgcj0iMS41IiBmaWxsPSJ3aGl0ZSIvPgogIDxjaXJjbGUgY3g9IjE3NyIgY3k9IjE2MyIgcj0iMS41IiBmaWxsPSJ3aGl0ZSIvPgogIAogIDwhLS0gTm9zZSAtLT4KICA8cGF0aCBkPSJNMTQ3LDE3MCBRMTQzLDE4MiAxMzgsMTg3IFExNDUsMTkxIDE1MCwxOTAgUTE1NSwxOTEgMTYyLDE4NyBRMTU3LDE4MiAxNTMsMTcwWiIgZmlsbD0iI2EwNjAzMCIgb3BhY2l0eT0iMC42Ii8+CiAgCiAgPCEtLSBTbWlsZSAtLT4KICA8cGF0aCBkPSJNMTI4LDIwMCBRMTUwLDIxNSAxNzIsMjAwIiBzdHJva2U9IiM3YTNhMWEiIHN0cm9rZS13aWR0aD0iMi41IiBmaWxsPSJub25lIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KICA8IS0tIFRlZXRoIGhpbnQgLS0+CiAgPHBhdGggZD0iTTEzMywyMDIgUTE1MCwyMTMgMTY3LDIwMiBRMTYwLDIwNyAxNTAsMjA4IFExNDAsMjA3IDEzMywyMDJaIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC43Ii8+CiAgCiAgPCEtLSBFYXIgbGVmdCAtLT4KICA8ZWxsaXBzZSBjeD0iODgiIGN5PSIxNzAiIHJ4PSIxMCIgcnk9IjE0IiBmaWxsPSIjYjU3NjNhIi8+CiAgPCEtLSBFYXIgcmlnaHQgLS0+CiAgPGVsbGlwc2UgY3g9IjIxMiIgY3k9IjE3MCIgcng9IjEwIiByeT0iMTQiIGZpbGw9IiNiNTc2M2EiLz4KCiAgPCEtLSBXYXRjaCBoaW50IG9uIHdyaXN0IC0tPgogIDxyZWN0IHg9IjIwMCIgeT0iMjk1IiB3aWR0aD0iMTgiIGhlaWdodD0iMTAiIHJ4PSIzIiBmaWxsPSIjNGE0YTRhIi8+CiAgPHJlY3QgeD0iMjAyIiB5PSIyOTciIHdpZHRoPSIxNCIgaGVpZ2h0PSI2IiByeD0iMiIgZmlsbD0iIzhhOWE4MCIvPgo8L3N2Zz4=" className="w-full object-contain" alt="" />
                                </div>
                                <div className="bg-surface p-8">
                                    <h3 className="text-2xl text-dark font-display mb-1.5">Dr. Nilanjan</h3>
                                    <p className="text-sm text-teal font-mono mb-5">FOUNDER & CHIEF ARCHITECT</p>
                                    <ul className="pl-3 list-disc">
                                        <li className="text-muted text-sm mb-2">MBBS, Burdwan Medical College (2019)</li>
                                        <li className="text-muted text-sm mb-2">MD Community & Family Medicine, AIIMS Patna</li>
                                        <li className="text-muted text-sm">PHC Deployment, Uttarakhand — active</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="text-left">
                            <p className="text-teal uppercase text-xs mb-4 tracking-[0.1em] font-mono">Built from the Ward</p>
                            <h2 className="text-[48px] font-[400] font-display text-dark leading-15 mb-4 max-w-1/2">Not From a Boardroom</h2>
                            <p className="text-muted text-base leading-7 mb-4">I'm a practising doctor. I've watched patients lose five years of records between referrals. I've seen chronic disease patients lost to follow-up simply because no system tracked them.</p>
                            <p className="text-muted text-base leading-7 mb-4">I built the first version of Vyasa at a PHC in Uttarakhand using Google Sheets and AppSheet — and it worked. Patients got prescriptions on WhatsApp. Staff stopped duplicating registers. Disease data became visible.</p>
                            <p className="text-muted text-base leading-7 mb-4">Vyasa is what I wish existed when I was seeing 80 patients a day. It's built for the way Indian doctors actually practice — not for the ideal conditions imagined by software companies in Bengaluru or Boston.</p>
                            <blockquote className="text-dark italic text-base bg-teal-glow border-l-2 p-6 rounded-r-xl border-teal font-display leading-7">"The doctor is the best person to build the doctor's OS. Every design decision comes from a morning OPD, not a product sprint."</blockquote>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-surface py-20 border-t border-gray" ref={section[1]}>
                <div className="container mx-auto px-10">
                    <div className="flex items-end justify-between mb-10">
                        <div className="max-w-3/4">
                            <p className="text-teal uppercase text-xs mb-4 tracking-[0.1em] font-mono">The Platform</p>
                            <h2 className="text-[48px] font-[400] font-display text-dark leading-15 mb-4">Everything Your Practice Needs. <br/>Nothing It Doesn't.</h2>
                        </div>
                        <p className="text-muted text-base max-w-80 text-right leading-7">Six modules. One login. Designed for solo doctors to 50-bed hospitals.</p>
                    </div>
                    <div className="grid grid-cols-3 bg-orange border border-gray rounded-3xl divide-x divide-y divide-gray overflow-hidden">
                        <ServiceCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto" data-name="Layer 1"><path d="m24 9a3 3 0 1 0 -4 2.816v4.184a6 6 0 0 1 -12 0v-.08a7.006 7.006 0 0 0 6-6.92v-4a5.006 5.006 0 0 0 -5-5 1 1 0 0 0 0 2 3 3 0 0 1 3 3v4a5 5 0 0 1 -10 0v-4a3 3 0 0 1 3-3 1 1 0 0 0 0-2 5.006 5.006 0 0 0 -5 5v4a7.006 7.006 0 0 0 6 6.92v.08a8 8 0 0 0 16 0v-4.184a3 3 0 0 0 2-2.816zm-3 1a1 1 0 1 1 1-1 1 1 0 0 1 -1 1z" fill="currentColor" /></svg>', title:"OPD Digitization", subTitle : "See patients faster", desc : "Record history, examination findings, investigations, and generate digital prescriptions in a structured, searchable format. Every visit logged, forever."}} />
                        <ServiceCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto" data-name="Layer 1"><path d="m22.696 19.134-.974-.562c.166-.497.278-1.019.278-1.572s-.111-1.075-.278-1.572l.974-.562c.478-.276.642-.888.366-1.366s-.887-.643-1.366-.366l-.973.562c-.705-.794-1.644-1.375-2.723-1.594v-1.101c0-.552-.448-1-1-1s-1 .448-1 1v1.101c-1.079.22-2.018.801-2.723 1.594l-.973-.562c-.48-.277-1.09-.111-1.366.366-.276.479-.112 1.09.366 1.366l.974.562c-.166.497-.278 1.019-.278 1.572s.111 1.075.278 1.572l-.974.562c-.478.276-.642.888-.366 1.366.278.482.896.639 1.366.366l.973-.562c.705.794 1.644 1.375 2.723 1.594v1.101c0 .553.448 1 1 1s1-.447 1-1v-1.101c1.079-.22 2.018-.801 2.723-1.594l.973.562c.47.273 1.088.116 1.366-.366.276-.479.112-1.09-.366-1.366zm-5.696.866c-1.654 0-3-1.346-3-3s1.346-3 3-3 3 1.346 3 3-1.346 3-3 3zm-7.086 1.939c-.457.039-.93.061-1.414.061-4.206 0-6.5-1.463-6.5-2.214v-2.328c1.426.886 3.515 1.458 5.969 1.534h.031c.538 0 .982-.428.999-.97.017-.552-.417-1.013-.969-1.03-3.736-.114-6.031-1.528-6.031-2.492v-2.042c1.426.886 3.515 1.458 5.969 1.534h.031c.538 0 .982-.428.999-.97.017-.552-.417-1.013-.969-1.03-3.736-.115-6.031-1.529-6.031-2.493v-2.041c1.535.954 3.835 1.541 6.5 1.541s4.965-.588 6.5-1.541v.041c0 .552.448 1 1 1s1-.448 1-1v-3c.002-2.564-3.652-4.499-8.498-4.499s-8.5 1.935-8.5 4.5v15.286c0 2.767 4.276 4.214 8.5 4.214.53 0 1.064-.022 1.586-.068.55-.048.958-.532.91-1.082-.048-.551-.53-.97-1.083-.91zm-1.414-19.939c3.968 0 6.5 1.48 6.5 2.5s-2.532 2.5-6.5 2.5-6.5-1.48-6.5-2.5 2.532-2.5 6.5-2.5z" fill="currentColor" /></svg>', title : "Longitudinal Patient Records", subTitle : "One patient, one record", desc : "Phone number as primary ID. Patient history accessible across every visit, every year — no UHID confusion, no lost registers."}} />
                        <ServiceCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" class="w-5 h-5 mx-auto" id="Capa_1" x="0px" y="0px" viewBox="0 0 24 24" style="enable-background:new 0 0 24 24;" xml:space="preserve" ><g id="WA_Logo"><g><path style="fill-rule:evenodd;clip-rule:evenodd;" d="M20.463,3.488C18.217,1.24,15.231,0.001,12.05,0    C5.495,0,0.16,5.334,0.157,11.892c-0.001,2.096,0.547,4.142,1.588,5.946L0.057,24l6.304-1.654    c1.737,0.948,3.693,1.447,5.683,1.448h0.005c6.554,0,11.89-5.335,11.893-11.893C23.944,8.724,22.708,5.735,20.463,3.488z     M12.05,21.785h-0.004c-1.774,0-3.513-0.477-5.031-1.378l-0.361-0.214l-3.741,0.981l0.999-3.648l-0.235-0.374    c-0.99-1.574-1.512-3.393-1.511-5.26c0.002-5.45,4.437-9.884,9.889-9.884c2.64,0,5.122,1.03,6.988,2.898    c1.866,1.869,2.893,4.352,2.892,6.993C21.932,17.351,17.498,21.785,12.05,21.785z M17.472,14.382    c-0.297-0.149-1.758-0.868-2.031-0.967c-0.272-0.099-0.47-0.149-0.669,0.148s-0.767,0.967-0.941,1.166    c-0.173,0.198-0.347,0.223-0.644,0.074c-0.297-0.149-1.255-0.462-2.39-1.475c-0.883-0.788-1.48-1.761-1.653-2.059    s-0.018-0.458,0.13-0.606c0.134-0.133,0.297-0.347,0.446-0.521C9.87,9.97,9.919,9.846,10.019,9.647    c0.099-0.198,0.05-0.372-0.025-0.521C9.919,8.978,9.325,7.515,9.078,6.92c-0.241-0.58-0.486-0.501-0.669-0.51    C8.236,6.401,8.038,6.4,7.839,6.4c-0.198,0-0.52,0.074-0.792,0.372c-0.272,0.298-1.04,1.017-1.04,2.479    c0,1.463,1.065,2.876,1.213,3.074c0.148,0.198,2.095,3.2,5.076,4.487c0.709,0.306,1.263,0.489,1.694,0.626    c0.712,0.226,1.36,0.194,1.872,0.118c0.571-0.085,1.758-0.719,2.006-1.413c0.248-0.694,0.248-1.29,0.173-1.413    C17.967,14.605,17.769,14.531,17.472,14.382z" fill="currentColor" /></g></g></svg>', title : "WhatsApp Prescriptions", subTitle : "Reaches them instantly", desc : `Prescription PDF sent to patient's WhatsApp the moment you sign it. SMS confirmation with UHID on registration. Zero phone calls asking "doctor ne kya likha."`}} />
                        <ServiceCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto"><path d="M21,6H11A3,3,0,0,0,8.064,8.386,3.451,3.451,0,0,0,6.5,8,3.5,3.5,0,0,0,3,11.5,3.464,3.464,0,0,0,3.351,13H2V2H0V22H2V19H22v3h2V9A3,3,0,0,0,21,6ZM10,9a1,1,0,0,1,1-1H21a1,1,0,0,1,1,1v4H10ZM5,11.5A1.5,1.5,0,1,1,6.5,13,1.5,1.5,0,0,1,5,11.5ZM2,17V15H22v2Z" fill="currentColor" /></svg>', title : "IPD & Bed Management", subTitle : "Admit to discharge in one flow", desc : "Manage admissions, bed allocation, nursing notes, ward updates, and discharge summaries. Nurses notified automatically on admission."}} />
                        <ServiceCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto"><path d="M24,11c0-1.568-.752-3.04-2-3.979v-.021c0-1.897-1.327-3.489-3.102-3.898-.409-1.774-2.002-3.102-3.898-3.102-1.194,0-2.267,.526-3,1.357-.733-.832-1.806-1.357-3-1.357-1.896,0-3.489,1.327-3.898,3.102-1.774,.409-3.102,2.001-3.102,3.898v.021c-1.248,.939-2,2.41-2,3.979,0,.886,.235,1.737,.686,2.5-.45,.763-.686,1.614-.686,2.5,0,1.686,.858,3.244,2.267,4.166,.719,2.278,2.812,3.834,5.233,3.834,1.858,0,3.504-.926,4.5-2.342,.996,1.415,2.642,2.342,4.5,2.342,2.422,0,4.515-1.556,5.233-3.834,1.408-.922,2.267-2.48,2.267-4.166,0-.886-.235-1.737-.686-2.5,.45-.763,.686-1.614,.686-2.5ZM7.5,22c-1.634,0-3.033-1.115-3.401-2.712-.065-.281-.248-.52-.502-.656-.985-.528-1.597-1.536-1.597-2.631,0-.675,.234-1.322,.679-1.872,.296-.367,.296-.89,0-1.257-.444-.549-.679-1.196-.679-1.872,0-1.07,.591-2.067,1.543-2.603,.37-.208,.568-.627,.494-1.045-.02-.115-.037-.231-.037-.352,0-1.103,.897-2,2-2,.553,0,1-.448,1-1,0-1.103,.897-2,2-2s2,.897,2,2v4h-2.268c-.346-.598-.992-1-1.732-1-1.105,0-2,.895-2,2s.895,2,2,2c.74,0,1.386-.402,1.732-1h2.268v5h-2.268c-.346-.598-.992-1-1.732-1-1.105,0-2,.895-2,2s.895,2,2,2c.74,0,1.386-.402,1.732-1h2.268v1.5c0,1.93-1.57,3.5-3.5,3.5Zm13.821-7.872c.444,.549,.679,1.196,.679,1.872,0,1.096-.611,2.104-1.597,2.631-.254,.136-.437,.375-.502,.656-.368,1.597-1.768,2.712-3.401,2.712-1.93,0-3.5-1.57-3.5-3.5v-4.5h2c1.654,0,3-1.346,3-3v-.268c.598-.346,1-.992,1-1.732,0-1.105-.895-2-2-2s-2,.895-2,2c0,.74,.402,1.386,1,1.732v.268c0,.551-.448,1-1,1h-2V4c0-1.103,.897-2,2-2s2,.897,2,2c0,.552,.447,1,1,1,1.103,0,2,.897,2,2,0,.121-.018,.237-.037,.352-.074,.418,.124,.837,.494,1.045,.952,.535,1.543,1.533,1.543,2.603,0,.675-.234,1.322-.679,1.872-.296,.367-.296,.89,0,1.257Z" fill="currentColor" /></svg>', title : "Disease Intelligence", subTitle : "IDSP-aligned outbreak signals", desc : "Real-time dashboard of disease patterns from your own OPD data. Know about a cluster forming before it becomes a public health event."}} />
                        <ServiceCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto"><path d="M19.95,5.536l-3.485-3.485c-1.322-1.322-3.08-2.05-4.95-2.05H7C4.243,0,2,2.243,2,5v14c0,2.757,2.243,5,5,5h10c2.757,0,5-2.243,5-5V10.485c0-1.87-.728-3.627-2.05-4.95Zm-1.414,1.414c.318,.318,.587,.671,.805,1.05h-4.341c-.551,0-1-.449-1-1V2.659c.379,.218,.733,.487,1.05,.805l3.485,3.485Zm1.464,12.05c0,1.654-1.346,3-3,3H7c-1.654,0-3-1.346-3-3V5c0-1.654,1.346-3,3-3h4.515c.163,0,.325,.008,.485,.023V7c0,1.654,1.346,3,3,3h4.977c.015,.16,.023,.322,.023,.485v8.515Zm-4.5-6h-7c-1.378,0-2.5,1.122-2.5,2.5v2c0,1.378,1.122,2.5,2.5,2.5h7c1.378,0,2.5-1.122,2.5-2.5v-2c0-1.378-1.122-2.5-2.5-2.5Zm.5,4.5c0,.276-.224,.5-.5,.5h-7c-.276,0-.5-.224-.5-.5v-2c0-.276,.224-.5,.5-.5h7c.276,0,.5,.224,.5,.5v2ZM6,10c0-.552,.448-1,1-1h2c.552,0,1,.448,1,1s-.448,1-1,1h-2c-.552,0-1-.448-1-1Zm0-4c0-.552,.448-1,1-1h2c.552,0,1,.448,1,1s-.448,1-1,1h-2c-.552,0-1-.448-1-1Z" fill="currentColor" /></svg>', title : "Smart Billing", subTitle : "Itemized, transparent, fast", desc : "Generate itemized bills including procedures, pharmacy, and insurance deductions. Patients receive summaries automatically on discharge."}} />
                    </div>
                </div>
            </section>
            <section className="bg-orange py-20 border-t border-gray" ref={section[2]}>
                <div className="container mx-auto px-10">
                    <div className="text-center max-w-3/4 mx-auto">
                        <p className="text-teal uppercase text-xs mb-4 tracking-[0.1em] font-mono text-center">Workflow</p>
                        <h2 className="text-[48px] font-[400] font-display text-dark leading-15 mb-4">From Registration to Discharge. <br/>One Seamless Flow.</h2>
                        <p className="text-muted text-center text-base max-w-140 leading-7 mx-auto mb-12">Every touchpoint connected. Every team member informed. No manual handoffs.</p>
                    </div>
                    <div className="relative ">
                        <div className="w-4/5 h-[1px] bg-gradient-to-r from-transparent via-teal to-transparent  absolute top-10 left-1/2 -translate-x-1/2"></div>
                        <div className="grid grid-cols-6 gap-6">
                            <WorkCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mx-auto text-teal" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24"><path d="m13.339,7.724l1.393-1.437,1.63,1.58,3.228-3.174,1.402,1.426-3.456,3.399c-.308.309-.727.482-1.173.482s-.864-.174-1.179-.489l-1.845-1.788Zm-3.339-.724c0-3.86,3.141-7,7-7s7,3.14,7,7-3.141,7-7,7-7-3.14-7-7Zm2,0c0,2.757,2.243,5,5,5s5-2.243,5-5-2.243-5-5-5-5,2.243-5,5Zm8,10h3.5v3.5c0,1.93-1.57,3.5-3.5,3.5h-11.5c-1.93,0-3.5-1.57-3.5-3.5V7H0v-3.5C0,1.57,1.57,0,3.5,0h7.844c-.705.57-1.322,1.245-1.828,2h-2.854c.217.455.338.964.338,1.5v17c0,.827.673,1.5,1.5,1.5s1.5-.673,1.5-1.5v-3.5h8v-1.056c.694-.077,1.363-.232,2-.457v1.513ZM5,3.5c0-.827-.673-1.5-1.5-1.5s-1.5.673-1.5,1.5v1.5h3v-1.5Zm7,15.5v1.5c0,.537-.121,1.045-.338,1.5h8.338c.827,0,1.5-.673,1.5-1.5v-1.5h-9.5Z" fill="currentColor" /></svg>', title: "Registration", desc: "~45 seconds"}} />
                            <WorkCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" class="w-6 h-6 mx-auto text-teal" data-name="Layer 1" viewBox="0 0 24 24" ><path d="m23.994,4.752C23.867,2.173,21.827.133,19.248.006c-1.328-.068-2.611.419-3.603,1.363-1.046.996-1.646,2.397-1.646,3.845v2.458c0,1.6,1.037,2.328,2,2.328h2.782c1.449,0,2.852-.601,3.849-1.647.944-.991,1.428-2.27,1.363-3.601Zm-2.812,2.222c-.621.652-1.496,1.026-2.4,1.026l-2.715.035s-.067-.092-.067-.363v-2.458c0-.902.373-1.776,1.024-2.396.557-.53,1.396-.813,2.126-.813,1.547.075,2.771,1.299,2.846,2.846.038.778-.251,1.533-.813,2.124Zm-18.183-.974C3,2.691,5.691,0,9,0,9.834,0,10.642.168,11.4.5c.506.221.737.811.516,1.316-.22.506-.808.742-1.316.516-.505-.22-1.043-.332-1.6-.332-2.206,0-4,1.794-4,4s1.794,4,4,4c.557,0,1.095-.112,1.6-.332.509-.223,1.097.01,1.316.516.222.506-.01,1.096-.516,1.316-.759.332-1.566.5-2.4.5-3.309,0-6-2.691-6-6Zm17,17c0,.553-.447,1-1,1s-1-.447-1-1c0-2.786-1.637-5.198-4-6.324v2.496c1.164.413,2,1.524,2,2.828v1c0,.553-.447,1-1,1s-1-.447-1-1v-1c0-.552-.448-1-1-1s-1,.448-1,1v1c0,.553-.447,1-1,1s-1-.447-1-1v-1c0-1.304.836-2.415,2-2.828v-3.1c-.327-.047-.661-.072-1-.072h-2c-.695,0-1.366.102-2,.292v2.977c.598.346,1,.992,1,1.732,0,1.105-.895,2-2,2s-2-.895-2-2c0-.74.402-1.386,1-1.732v-2.009c-1.812,1.267-3,3.368-3,5.741,0,.553-.447,1-1,1S0,23.553,0,23C0,18.037,4.037,14,9,14h2c4.963,0,9,4.037,9,9Z" fill="currentColor" /></svg>', title : "Consultation", desc : "Structured Rx"}} />
                            <WorkCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-6 h-6 mx-auto text-teal"><path d="m6.5,16H1C.448,16,0,15.552,0,15s.448-1,1-1h4.965l1.703-2.555c.197-.296.542-.473.894-.443.356.022.673.232.833.551l2.229,4.459,1.044-1.566c.186-.278.498-.445.832-.445h4.5c.552,0,1,.448,1,1s-.448,1-1,1h-3.965l-1.703,2.555c-.186.279-.499.445-.832.445-.021,0-.042,0-.062-.002-.356-.022-.673-.232-.833-.551l-2.229-4.459-1.044,1.566c-.186.278-.498.445-.832.445Zm15.5-5.515v8.515c0,2.757-2.243,5-5,5H7c-2.757,0-5-2.243-5-5,0-.552.448-1,1-1s1,.448,1,1c0,1.654,1.346,3,3,3h10c1.654,0,3-1.346,3-3v-8.515c0-.163-.008-.325-.023-.485h-4.977c-1.654,0-3-1.346-3-3V2.023c-.16-.015-.322-.023-.485-.023h-4.515c-1.654,0-3,1.346-3,3v6c0,.552-.448,1-1,1s-1-.448-1-1v-6C2,2.243,4.243,0,7,0h4.515c1.87,0,3.627.728,4.95,2.05l3.485,3.485c1.322,1.322,2.05,3.08,2.05,4.95Zm-2.659-2.485c-.218-.379-.487-.733-.805-1.05l-3.485-3.485c-.318-.318-.671-.587-1.05-.805v4.341c0,.551.449,1,1,1h4.341Z" fill="currentColor" /></svg>', title : "Investigations", desc : "Auto-alert doctor"}} />
                            <WorkCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-6 h-6 mx-auto text-teal"><path d="m19,4h-4v-1c0-1.654-1.346-3-3-3s-3,1.346-3,3v1h-4C2.243,4,0,6.243,0,9v10c0,2.757,2.243,5,5,5h14c2.757,0,5-2.243,5-5v-10c0-2.757-2.243-5-5-5Zm-8-1c0-.552.449-1,1-1s1,.448,1,1v1.995s0,.003,0,.005,0,.003,0,.005v.995s-2.001,0-2.001,0v-3Zm11,16c0,1.654-1.346,3-3,3H5c-1.654,0-3-1.346-3-3v-10c0-1.654,1.346-3,3-3h4c0,1.103.897,2,2,2h2c1.103,0,2-.897,2-2h4c1.654,0,3,1.346,3,3v10Zm-12.5-6.5c0-1.381,1.119-2.5,2.5-2.5s2.5,1.119,2.5,2.5-1.119,2.5-2.5,2.5-2.5-1.119-2.5-2.5Zm7.468,7.251c.138.534-.184,1.08-.719,1.218-.538.139-1.08-.185-1.218-.72-.331-1.282-1.634-2.249-3.032-2.249s-2.702.967-3.032,2.249c-.116.451-.522.751-.968.751-.082,0-.166-.01-.25-.031-.535-.138-.857-.683-.719-1.218.559-2.174,2.648-3.751,4.968-3.751s4.409,1.577,4.968,3.751Z" fill="currentColor" /></svg>', title : "IPD Admission", desc : "Nurse notified"}} />
                            <WorkCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-6 h-6 mx-auto text-teal"><path d="m12,15c3.309,0,6-2.691,6-6V3c0-1.654-1.346-3-3-3h-6c-1.654,0-3,1.346-3,3v6c0,3.309,2.691,6,6,6Zm0-2c-2.206,0-4-1.794-4-4v-1h8v1c0,2.206-1.794,4-4,4Zm4-10v3h-3v-1h1c.553,0,1-.447,1-1s-.447-1-1-1h-1v-1h2c.552,0,1,.448,1,1Zm-8,0c0-.552.448-1,1-1h2v1h-1c-.553,0-1,.447-1,1s.447,1,1,1h1v1h-3v-3Zm13,20c0,.553-.447,1-1,1s-1-.447-1-1c0-1.823-.769-3.817-1.869-4.849-.144-.134-.315-.159-.4-.144-.165.007-.322.082-.432.205l-3.518,4.411c-.189.237-.477.376-.781.376h0c-.305,0-.593-.14-.782-.378l-3.543-4.457c-.074-.082-.231-.156-.396-.164-.095-.01-.258.009-.401.143-1.105,1.032-1.877,3.029-1.877,4.856,0,.553-.447,1-1,1s-1-.447-1-1c0-2.413.986-4.893,2.512-6.317.503-.471,1.151-.718,1.86-.68.7.033,1.368.353,1.833.877l2.796,3.515,2.77-3.471c.501-.564,1.17-.883,1.87-.914.688-.037,1.354.211,1.858.683,1.519,1.424,2.501,3.9,2.501,6.308Z" fill="currentColor" /></svg>', title : "Nursing Updates", desc : "Real-time notes"}} />
                            <WorkCard values={{svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-6 h-6 mx-auto text-teal"><path d="m23.195,14.085l-2.159,2.157v1.722c0,1.654-1.346,3-3,3h-1.721l-2.158,2.157c-.565.566-1.319.879-2.121.879s-1.555-.312-2.121-.879l-2.157-2.157h-1.722c-1.654,0-3-1.346-3-3v-1.722l-2.157-2.157c-1.17-1.169-1.17-3.073,0-4.243l2.157-2.157v-1.721c0-1.654,1.346-3,3-3h1.722l2.157-2.158c1.134-1.135,3.111-1.132,4.243,0l2.157,2.157h1.721c.553,0,1,.448,1,1s-.447,1-1,1h-2.135c-.266,0-.52-.105-.707-.293l-2.451-2.451c-.377-.376-1.034-.378-1.414,0l-2.45,2.451c-.188.188-.441.293-.707.293h-2.136c-.552,0-1,.449-1,1v2.135c0,.265-.105.52-.293.707l-2.45,2.45c-.39.39-.39,1.024,0,1.415l2.45,2.45c.188.188.293.441.293.707v2.136c0,.552.448,1,1,1h2.136c.266,0,.52.105.707.293l2.45,2.45c.379.378,1.037.378,1.413,0l2.452-2.45c.188-.188.441-.293.707-.293h2.135c.552,0,1-.448,1-1v-2.136c0-.266.105-.52.293-.707l2.451-2.45c.39-.39.39-1.025,0-1.415-.39-.391-.39-1.024,0-1.414.391-.39,1.024-.391,1.415,0,1.168,1.169,1.168,3.072,0,4.242Zm-12.474-.423l-3.018-2.988c-.394-.39-1.025-.385-1.415.007-.389.392-.385,1.025.007,1.414l3.019,2.989c.614.608,1.422.913,2.229.913s1.617-.307,2.232-.918l8.93-8.871c.392-.389.394-1.022.004-1.414-.39-.392-1.022-.395-1.414-.005l-8.93,8.872c-.453.451-1.19.45-1.644,0Z" fill="currentColor" /></svg>', title : "Billing & Discharge", desc : "Summary on WhatsApp"}} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-surface pt-20 pb-40 border-t border-gray">
                <div className="container mx-auto px-10">
                    <div className="text-left max-w-3/4">
                        <p className="text-teal uppercase text-xs mb-4 tracking-[0.1em] font-mono">Platform Features</p>
                        <h2 className="text-[48px] font-[400] font-display text-dark leading-15 mb-4">Everything in One Place</h2>
                        <p className="text-muted text-left text-base max-w-110 leading-7 mb-8">Six modules that cover the full clinical journey — from registration to discharge, OPD to IPD.</p>
                    </div>
                    <div className="mt-5">
                        <Swiper
                        modules={[Navigation, Pagination]}
                        spaceBetween={20}
                        slidesPerView={3.5}
                        navigation={true}  
                        pagination={{ clickable: true }}
                        loop={true}
                        >
                            <SwiperSlide>
                                <FeatureCard values={{id: 1, svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto" data-name="Layer 1"><path d="m24 9a3 3 0 1 0 -4 2.816v4.184a6 6 0 0 1 -12 0v-.08a7.006 7.006 0 0 0 6-6.92v-4a5.006 5.006 0 0 0 -5-5 1 1 0 0 0 0 2 3 3 0 0 1 3 3v4a5 5 0 0 1 -10 0v-4a3 3 0 0 1 3-3 1 1 0 0 0 0-2 5.006 5.006 0 0 0 -5 5v4a7.006 7.006 0 0 0 6 6.92v.08a8 8 0 0 0 16 0v-4.184a3 3 0 0 0 2-2.816zm-3 1a1 1 0 1 1 1-1 1 1 0 0 1 -1 1z" fill="currentColor" /></svg>', title:"OPD Digitization", subTitle : "See patients faster", desc : "Replace your register with a structured digital workflow. Every consultation captured, searchable, and shareable.", list : ['Chief complaint, history & examination', 'Digital prescription generation', 'Investigation orders & results', 'Visit-wise consultation timeline'], tag : '✓ LIVE IN PILOT'}} />
                            </SwiperSlide>
                            <SwiperSlide>
                                <FeatureCard values={{id: 2, svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto" data-name="Layer 1"><path d="m22.696 19.134-.974-.562c.166-.497.278-1.019.278-1.572s-.111-1.075-.278-1.572l.974-.562c.478-.276.642-.888.366-1.366s-.887-.643-1.366-.366l-.973.562c-.705-.794-1.644-1.375-2.723-1.594v-1.101c0-.552-.448-1-1-1s-1 .448-1 1v1.101c-1.079.22-2.018.801-2.723 1.594l-.973-.562c-.48-.277-1.09-.111-1.366.366-.276.479-.112 1.09.366 1.366l.974.562c-.166.497-.278 1.019-.278 1.572s.111 1.075.278 1.572l-.974.562c-.478.276-.642.888-.366 1.366.278.482.896.639 1.366.366l.973-.562c.705.794 1.644 1.375 2.723 1.594v1.101c0 .553.448 1 1 1s1-.447 1-1v-1.101c1.079-.22 2.018-.801 2.723-1.594l.973.562c.47.273 1.088.116 1.366-.366.276-.479.112-1.09-.366-1.366zm-5.696.866c-1.654 0-3-1.346-3-3s1.346-3 3-3 3 1.346 3 3-1.346 3-3 3zm-7.086 1.939c-.457.039-.93.061-1.414.061-4.206 0-6.5-1.463-6.5-2.214v-2.328c1.426.886 3.515 1.458 5.969 1.534h.031c.538 0 .982-.428.999-.97.017-.552-.417-1.013-.969-1.03-3.736-.114-6.031-1.528-6.031-2.492v-2.042c1.426.886 3.515 1.458 5.969 1.534h.031c.538 0 .982-.428.999-.97.017-.552-.417-1.013-.969-1.03-3.736-.115-6.031-1.529-6.031-2.493v-2.041c1.535.954 3.835 1.541 6.5 1.541s4.965-.588 6.5-1.541v.041c0 .552.448 1 1 1s1-.448 1-1v-3c.002-2.564-3.652-4.499-8.498-4.499s-8.5 1.935-8.5 4.5v15.286c0 2.767 4.276 4.214 8.5 4.214.53 0 1.064-.022 1.586-.068.55-.048.958-.532.91-1.082-.048-.551-.53-.97-1.083-.91zm-1.414-19.939c3.968 0 6.5 1.48 6.5 2.5s-2.532 2.5-6.5 2.5-6.5-1.48-6.5-2.5 2.532-2.5 6.5-2.5z" fill="currentColor" /></svg>', title : "Longitudinal Patient Records", subTitle : "One patient, one record", desc : "Phone number as primary ID. Every visit, every year — accessible instantly across your entire practice.", list : ['No UHID confusion, no lost registers', 'Chronic disease timeline view', 'Cross-visit drug history', 'Family linkage support'], tag : '✓ LIVE IN PILOT'}} />
                            </SwiperSlide>
                            <SwiperSlide>
                                <FeatureCard values={{id: 3, svg : '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" class="w-5 h-5 mx-auto" id="Capa_1" x="0px" y="0px" viewBox="0 0 24 24" style="enable-background:new 0 0 24 24;" xml:space="preserve" ><g id="WA_Logo"><g><path style="fill-rule:evenodd;clip-rule:evenodd;" d="M20.463,3.488C18.217,1.24,15.231,0.001,12.05,0    C5.495,0,0.16,5.334,0.157,11.892c-0.001,2.096,0.547,4.142,1.588,5.946L0.057,24l6.304-1.654    c1.737,0.948,3.693,1.447,5.683,1.448h0.005c6.554,0,11.89-5.335,11.893-11.893C23.944,8.724,22.708,5.735,20.463,3.488z     M12.05,21.785h-0.004c-1.774,0-3.513-0.477-5.031-1.378l-0.361-0.214l-3.741,0.981l0.999-3.648l-0.235-0.374    c-0.99-1.574-1.512-3.393-1.511-5.26c0.002-5.45,4.437-9.884,9.889-9.884c2.64,0,5.122,1.03,6.988,2.898    c1.866,1.869,2.893,4.352,2.892,6.993C21.932,17.351,17.498,21.785,12.05,21.785z M17.472,14.382    c-0.297-0.149-1.758-0.868-2.031-0.967c-0.272-0.099-0.47-0.149-0.669,0.148s-0.767,0.967-0.941,1.166    c-0.173,0.198-0.347,0.223-0.644,0.074c-0.297-0.149-1.255-0.462-2.39-1.475c-0.883-0.788-1.48-1.761-1.653-2.059    s-0.018-0.458,0.13-0.606c0.134-0.133,0.297-0.347,0.446-0.521C9.87,9.97,9.919,9.846,10.019,9.647    c0.099-0.198,0.05-0.372-0.025-0.521C9.919,8.978,9.325,7.515,9.078,6.92c-0.241-0.58-0.486-0.501-0.669-0.51    C8.236,6.401,8.038,6.4,7.839,6.4c-0.198,0-0.52,0.074-0.792,0.372c-0.272,0.298-1.04,1.017-1.04,2.479    c0,1.463,1.065,2.876,1.213,3.074c0.148,0.198,2.095,3.2,5.076,4.487c0.709,0.306,1.263,0.489,1.694,0.626    c0.712,0.226,1.36,0.194,1.872,0.118c0.571-0.085,1.758-0.719,2.006-1.413c0.248-0.694,0.248-1.29,0.173-1.413    C17.967,14.605,17.769,14.531,17.472,14.382z" fill="currentColor" /></g></g></svg>', title : "WhatsApp Prescriptions", subTitle : "Reaches them the moment you sign", desc : `Prescription PDF lands on the patient's WhatsApp automatically. No phone calls asking what the doctor prescribed.`, list : ['Auto-send on prescription save', 'SMS UHID confirmation on registration', 'Discharge summaries & follow-up reminders', 'Credit wallet — pay only for what you use'], tag: "✓ LIVE IN PILOT"}} />
                            </SwiperSlide>
                            <SwiperSlide>
                                <FeatureCard values={{id: 4, svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto"><path d="M21,6H11A3,3,0,0,0,8.064,8.386,3.451,3.451,0,0,0,6.5,8,3.5,3.5,0,0,0,3,11.5,3.464,3.464,0,0,0,3.351,13H2V2H0V22H2V19H22v3h2V9A3,3,0,0,0,21,6ZM10,9a1,1,0,0,1,1-1H21a1,1,0,0,1,1,1v4H10ZM5,11.5A1.5,1.5,0,1,1,6.5,13,1.5,1.5,0,0,1,5,11.5ZM2,17V15H22v2Z" fill="currentColor" /></svg>', title : "IPD & Bed Management", subTitle : "Admit to discharge in one flow", desc : "Manage admissions, bed allocation, nursing updates, and discharge summaries — all from one screen.", list: ['Bed occupancy live view', 'Nurse auto-notified on admission', 'Ward round notes & vitals', 'Discharge summary auto-generation'], tag : "◎ COMING SOON" }} />
                            </SwiperSlide>
                            <SwiperSlide>
                                <FeatureCard values={{id: 5, svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto"><path d="M24,11c0-1.568-.752-3.04-2-3.979v-.021c0-1.897-1.327-3.489-3.102-3.898-.409-1.774-2.002-3.102-3.898-3.102-1.194,0-2.267,.526-3,1.357-.733-.832-1.806-1.357-3-1.357-1.896,0-3.489,1.327-3.898,3.102-1.774,.409-3.102,2.001-3.102,3.898v.021c-1.248,.939-2,2.41-2,3.979,0,.886,.235,1.737,.686,2.5-.45,.763-.686,1.614-.686,2.5,0,1.686,.858,3.244,2.267,4.166,.719,2.278,2.812,3.834,5.233,3.834,1.858,0,3.504-.926,4.5-2.342,.996,1.415,2.642,2.342,4.5,2.342,2.422,0,4.515-1.556,5.233-3.834,1.408-.922,2.267-2.48,2.267-4.166,0-.886-.235-1.737-.686-2.5,.45-.763,.686-1.614,.686-2.5ZM7.5,22c-1.634,0-3.033-1.115-3.401-2.712-.065-.281-.248-.52-.502-.656-.985-.528-1.597-1.536-1.597-2.631,0-.675,.234-1.322,.679-1.872,.296-.367,.296-.89,0-1.257-.444-.549-.679-1.196-.679-1.872,0-1.07,.591-2.067,1.543-2.603,.37-.208,.568-.627,.494-1.045-.02-.115-.037-.231-.037-.352,0-1.103,.897-2,2-2,.553,0,1-.448,1-1,0-1.103,.897-2,2-2s2,.897,2,2v4h-2.268c-.346-.598-.992-1-1.732-1-1.105,0-2,.895-2,2s.895,2,2,2c.74,0,1.386-.402,1.732-1h2.268v5h-2.268c-.346-.598-.992-1-1.732-1-1.105,0-2,.895-2,2s.895,2,2,2c.74,0,1.386-.402,1.732-1h2.268v1.5c0,1.93-1.57,3.5-3.5,3.5Zm13.821-7.872c.444,.549,.679,1.196,.679,1.872,0,1.096-.611,2.104-1.597,2.631-.254,.136-.437,.375-.502,.656-.368,1.597-1.768,2.712-3.401,2.712-1.93,0-3.5-1.57-3.5-3.5v-4.5h2c1.654,0,3-1.346,3-3v-.268c.598-.346,1-.992,1-1.732,0-1.105-.895-2-2-2s-2,.895-2,2c0,.74,.402,1.386,1,1.732v.268c0,.551-.448,1-1,1h-2V4c0-1.103,.897-2,2-2s2,.897,2,2c0,.552,.447,1,1,1,1.103,0,2,.897,2,2,0,.121-.018,.237-.037,.352-.074,.418,.124,.837,.494,1.045,.952,.535,1.543,1.533,1.543,2.603,0,.675-.234,1.322-.679,1.872-.296,.367-.296,.89,0,1.257Z" fill="currentColor" /></svg>', title : "Disease Intelligence", subTitle : "IDSP-aligned outbreak signals", desc : "Real-time disease pattern signals from your own OPD data. Spot a cluster before it becomes a public health event.", list : ['Top diagnoses dashboard — daily & weekly', 'Seasonal illness trend tracking', 'IDSP S & P form auto-preparation', 'Geographic patient distribution'], tag : "◎ COMING SOON"}} />
                            </SwiperSlide>
                            <SwiperSlide>
                                <FeatureCard values={{id: 6, svg : '<svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" class="w-5 h-5 mx-auto"><path d="M19.95,5.536l-3.485-3.485c-1.322-1.322-3.08-2.05-4.95-2.05H7C4.243,0,2,2.243,2,5v14c0,2.757,2.243,5,5,5h10c2.757,0,5-2.243,5-5V10.485c0-1.87-.728-3.627-2.05-4.95Zm-1.414,1.414c.318,.318,.587,.671,.805,1.05h-4.341c-.551,0-1-.449-1-1V2.659c.379,.218,.733,.487,1.05,.805l3.485,3.485Zm1.464,12.05c0,1.654-1.346,3-3,3H7c-1.654,0-3-1.346-3-3V5c0-1.654,1.346-3,3-3h4.515c.163,0,.325,.008,.485,.023V7c0,1.654,1.346,3,3,3h4.977c.015,.16,.023,.322,.023,.485v8.515Zm-4.5-6h-7c-1.378,0-2.5,1.122-2.5,2.5v2c0,1.378,1.122,2.5,2.5,2.5h7c1.378,0,2.5-1.122,2.5-2.5v-2c0-1.378-1.122-2.5-2.5-2.5Zm.5,4.5c0,.276-.224,.5-.5,.5h-7c-.276,0-.5-.224-.5-.5v-2c0-.276,.224-.5,.5-.5h7c.276,0,.5,.224,.5,.5v2ZM6,10c0-.552,.448-1,1-1h2c.552,0,1,.448,1,1s-.448,1-1,1h-2c-.552,0-1-.448-1-1Zm0-4c0-.552,.448-1,1-1h2c.552,0,1,.448,1,1s-.448,1-1,1h-2c-.552,0-1-.448-1-1Z" fill="currentColor" /></svg>', title : "Smart Billing", subTitle : "Itemized, transparent, fast", desc : "Generate itemized bills for procedures, pharmacy, and investigations. Patients get their summary automatically on discharge.", list : ['Procedure & pharmacy line items', 'Insurance deduction support', 'Bill summary on WhatsApp', 'Revenue analytics by month'], tag : "◎ COMING SOON"}} />
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
            </section>
            <section className="bg-orange py-20 border-t border-gray" ref={section[3]}>
                <div className="container px-10 mx-auto">
                    <div className="text-center max-w-3/4 mx-auto">
                        <p className="text-teal uppercase text-xs mb-4 tracking-[0.1em] font-mono text-center">Pricing</p>
                        <h2 className="text-[48px] font-[400] font-display text-dark leading-15 mb-4">Transparent Pricing. <br/>No Surprises.</h2>
                        <p className="text-muted text-center text-base max-w-140 leading-7 mx-auto mb-8">Start free. Upgrade when you're ready. Annual plans at 10× monthly (2 months free).</p>
                    </div>
                    <div className="grid grid-cols-3 mt-10 max-w-11/12 mx-auto gap-5 2xl:max-w-8/10">
                        <div className="bg-surface p-7 border border-gray rounded-3xl hover:translate-y-[-4px] hover:border-[#3ecf8e4d]">
                            <div className="flex flex-col justify-between h-full">
                                <div className="text-first">
                                    <p className="text-xs text-teal tracking-[0.1em] mb-4">Free</p>
                                    <div className="text-5xl text-dark font-display mb-2">₹0 <span className="font-body text-muted text-sm">/ month</span></div>
                                    <p className="text-muted text-sm ">For solo doctors getting started. Up to 50 patients/month.</p>
                                    <hr className="border-gray my-7" />
                                    <ul className="p-0 mb-6">
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            OPD module (50 patients/mo)
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Digital prescriptions
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Basic patient records
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            WhatsApp Rx (10/mo included)
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Single doctor login
                                        </li>
                                    </ul>
                                </div>
                                <Link className="w-full inline-block p-2.5 text-center rounded-lg border border-gray text-dark text-sm font-semibold hover:border-teal hover:text-teal">Start Free →</Link>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-[#dff0e6] to-[#cce8d6] p-7 border border-teal rounded-3xl hover:translate-y-[-4px] hover:border-[#3ecf8e4d] relative">
                            <div className="text-white w-max bg-teal px-5 py-1.5 rounded-full text-xs font-mono tracking-[0.06em] absolute -top-3 left-1/2 -translate-x-1/2">MOST POPULAR</div>
                            <div className="flex flex-col justify-between h-full">
                                <div className="text-first">
                                    <p className="text-xs text-teal tracking-[0.1em] mb-4">Solo</p>
                                    <div className="text-5xl text-dark font-display mb-2">₹999 <span className="font-body text-muted text-sm">/ month</span></div>
                                    <p className="text-muted text-sm ">Full OPD for individual practitioners. Unlimited patients.</p>
                                    <hr className="border-gray my-7" />
                                    <ul className="p-0 mb-6">
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Unlimited OPD patients
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Longitudinal patient records
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            WhatsApp Rx (200/mo included)
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Follow-up tracking
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Analytics dashboard
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Disease intelligence signals
                                        </li>
                                    </ul>
                                </div>
                                <Link className="w-full inline-block p-2.5 text-center rounded-lg bg-teal border border-gray text-orange text-sm font-semibold hover:bg-[#155c30]">Get Solo Plan →</Link>
                            </div>
                        </div>
                        <div className="bg-surface p-7 border border-gray rounded-3xl hover:translate-y-[-4px] hover:border-[#3ecf8e4d]">
                            <div className="flex flex-col justify-between h-full">
                                <div className="text-first">
                                    <p className="text-xs text-teal tracking-[0.1em] mb-4">Basic</p>
                                    <div className="text-5xl text-dark font-display mb-2">₹1,499 <span className="font-body text-muted text-sm">/ month</span></div>
                                    <p className="text-muted text-sm ">For small clinics and nursing homes with a team.</p>
                                    <hr className="border-gray my-7" />
                                    <ul className="p-0 mb-6">
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Everything in Solo
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            IPD & bed management
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Smart billing module
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Nursing notes & alerts
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            Up to 5 staff logins
                                        </li>
                                        <li className="flex gap-2 text-muted text-sm items-center mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3 h-3"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                            WhatsApp add-on via credit wallet
                                        </li>
                                    </ul>
                                </div>
                                <Link className="w-full inline-block p-2.5 text-center rounded-lg border border-gray text-dark text-sm font-semibold hover:border-teal hover:text-teal">Get Basic Plan →</Link>
                            </div>
                        </div>
                    </div>
                    <p className="my-8 font-mono text-sm text-muted text-center">Enterprise / Hospital plans → Contact us directly  ·  Annual = 10× monthly</p> 
                    <div className="bg-gradient-to-br from-[#1a6b3c] to-[#0f4a28] mt-20 p-20 rounded-4xl border border-[#1a6b3c66]" ref={section[4]}>
                        <div className="text-center">
                            <div className="text-orange bg-white/10 border border-white/20 px-8 py-2 w-max mx-auto rounded-full text-xs font-moto"><span className="inline-block w-3 h-3 rounded-full bg-orange mr-2 -mb-[2px]"></span> 7 of 10 pilot spots remaining</div>
                            <h2 className="text-[48px] font-[400] font-display text-orange leading-14 mb-6 mt-6">Join the Founding 10. <br/>Pilot Program Now Open.</h2>
                            <p className="text-base max-w-1/2 mx-auto text-orange/75 leading-7 ">We're onboarding 10 doctors in Uttarakhand for a free 90-day pilot. Full platform access. Direct founder onboarding. Your feedback shapes every feature we build next.</p>
                            <div className="flex flex-wrap justify-between gap-2 my-10">
                                <div className="text-orange/80 flex gap-2 text-sm items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#7ddfaa]"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                    Full Solo plan free for 90 days
                                </div>
                                <div className="text-orange/80 flex gap-2 text-sm items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#7ddfaa]"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                    Direct WhatsApp access to founder
                                </div>
                                <div className="text-orange/80 flex gap-2 text-sm items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#7ddfaa]"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                    Priority feature requests
                                </div>
                                <div className="text-orange/80 flex gap-2 text-sm items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#7ddfaa]"><path d="M22.319,4.431,8.5,18.249a1,1,0,0,1-1.417,0L1.739,12.9a1,1,0,0,0-1.417,0h0a1,1,0,0,0,0,1.417l5.346,5.345a3.008,3.008,0,0,0,4.25,0L23.736,5.847a1,1,0,0,0,0-1.416h0A1,1,0,0,0,22.319,4.431Z" fill="currentColor" /></svg>
                                    Founding doctor badge + 50% lifetime discount
                                </div>
                            </div>
                            <Link className="text-base inline-block font-semibold text-teal py-4 px-8 mx-auto bg-orange rounded-xl hover:-translate-y-[3px] hover:shadosw-lg">Apply for the Pilot →</Link>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-20 bg-surface border-t border-gray">
                <div className="container mx-auto px-10">
                    <div className="text-center max-w-3/4 mx-auto">
                        <p className="text-teal uppercase text-xs mb-4 tracking-[0.1em] font-mono text-center">Doctor Survey</p>
                        <h2 className="text-[48px] font-[400] font-display text-dark leading-15 mb-4">Help Us Build <br/>the Right Tool for You</h2>
                        <p className="text-muted text-center text-base max-w-135 leading-7 mx-auto mb-8">You're not just joining a waitlist — you're shaping the product. Tell us about your practice.</p>
                    </div>
                    <div className="max-w-3/5 mx-auto bg-orange p-8 rounded-4xl border border-gray">
                        <form>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-group">
                                    <label htmlFor="full_name" className="text-sm text-muted w-full inline-block mb-2 font-mono  tracking-[0.04em]">Full Name</label>
                                    <input type="text" id="full_name" className="py-2.5 px-3.5 bg-surface w-full border border-gray rounded-lg text-sm outline-none focus:border-teal" placeholder="Dr. Your Name" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="number" className="text-sm text-muted w-full inline-block mb-2 font-mono  tracking-[0.04em]">WhatsApp Number</label>
                                    <input type="tel" id="number" className="py-2.5 px-3.5 bg-surface w-full border border-gray rounded-lg text-sm outline-none focus:border-teal" placeholder="+91123456789" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="specility" className="text-sm text-muted w-full inline-block mb-2 font-mono  tracking-[0.04em]">Specialty</label>
                                    <select id="specility" className="py-2.5 px-3.5 bg-surface w-full border border-gray rounded-lg text-sm cursor-pointer placeholder:text-muted outline-none">
                                        <option value="">Select specility</option>
                                        <option value="General Medicine">General Medicine</option>
                                        <option value="General Surgery">General Surgery</option>
                                        <option value="Gynaecology & Obstetrics">Gynaecology & Obstetrics</option>
                                        <option value="Orthopaedics">Orthopaedics</option>
                                        <option value="Community Medicine">Community Medicine</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="city" className="text-sm text-muted w-full inline-block mb-2 font-mono  tracking-[0.04em]">City / District</label>
                                    <input type="text" id="city" className="py-2.5 px-3.5 bg-surface w-full border border-gray rounded-lg text-sm outline-none focus:border-teal" placeholder="e.g. Dehradun, Haridwar" />
                                </div>
                                <div className="col-span-2 form-group">
                                    <label htmlFor="practice" className="text-sm text-muted w-full inline-block mb-2 font-mono  tracking-[0.04em]">Practice Type</label>
                                    <select id="practice" className="py-2.5 px-3.5 bg-surface w-full border border-gray rounded-lg text-sm cursor-pointer placeholder:text-muted outline-none">
                                        <option value="">Select Practice Type</option>
                                        <option value="Solo clinic / private practice">Solo clinic / private practice</option>
                                        <option value="Small nursing home (< 20 beds)">Small nursing home ( 20 beds)</option>
                                        <option value="Gynaecology & Obstetrics">Medium hospital (20–50 beds)</option>
                                        <option value="Government / PHC / CHC">Government / PHC / CHC</option>
                                        <option value="Polyclinic / multi-specialty">Polyclinic / multi-specialty</option>
                                    </select>
                                </div>
                                <div className="col-span-2 form-group">
                                    <label htmlFor="plan" className="text-sm text-muted w-full inline-block mb-2 font-mono tracking-[0.04em]">Biggest daily pain point</label>
                                    <textarea id="plan" rows="3" placeholder="What frustrates you most about how you currently manage patient records or OPD workflow?" className="py-2.5 px-3.5 bg-surface w-full border border-gray rounded-lg text-sm outline-none focus:border-teal"></textarea>
                                </div>
                            </div>  
                            <button className="text-orange bg-teal mt-4 w-full text-center p-3 rounded-lg font-body hover:bg-[#155c30] cursor-pointer font-bold">Submit & Join Waitlist →</button>
                        </form>
                    </div>
                </div>
            </section>
            <section className="py-10 border-t border-gray bg-orange">
                <div className="container px-10 mx-auto">
                    <div className="flex gap-8 justify-center">
                        <div className="flex justify-start gap-3 text-muted font-mono text-sm items-center">
                            <div className="icon w-10 h-10 shadow-sm rounded-lg bg-white  content-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="text-tral w-5 h-5 mx-auto" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24">
                                    <path d="m20,0H5c-1.654,0-3,1.346-3,3v18c0,1.654,1.346,3,3,3h17V2c0-1.103-.897-2-2-2Zm0,18h-12V2h12v16ZM5,2h1v16h-1c-.352,0-.686.072-1,.184V3c0-.551.448-1,1-1Zm0,20c-.552,0-1-.449-1-1s.448-1,1-1h15v2H5Zm8.141-13.74l-2.037-2.152,1.387-1.441,1.496,1.582,2.543-2.631,1.398,1.43-3.113,3.221c-.459.474-1.22.471-1.674-.007Zm-.555,4.74l-1.793-1.793,1.414-1.414,1.793,1.793,1.793-1.793,1.414,1.414-1.793,1.793,1.793,1.793-1.414,1.414-1.793-1.793-1.793,1.793-1.414-1.414,1.793-1.793Z" fill="currentColor" />
                                </svg>
                            </div>
                            DPDP Act 2023 Compliant
                        </div>
                        <div className="flex justify-center gap-3 text-muted font-mono text-sm items-center">
                            <div className="icon w-10 h-10 shadow-sm rounded-lg bg-white  content-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="text-tral w-5 h-5 mx-auto" id="Layer_1" viewBox="0 0 24 24" data-name="Layer 1"><path d="m22.5 18c0-.46-.089-.895-.218-1.312l1.417-.816-.999-1.732-1.41.813c-.605-.652-1.393-1.126-2.289-1.331v-1.621h-2v1.621c-.896.205-1.685.678-2.289 1.331l-1.41-.813-.999 1.732 1.417.816c-.129.418-.218.853-.218 1.312s.089.895.218 1.312l-1.417.816.999 1.732 1.41-.813c.605.652 1.393 1.126 2.289 1.331v1.621h2v-1.621c.896-.205 1.685-.678 2.289-1.331l1.41.813.999-1.732-1.417-.816c.129-.418.218-.853.218-1.312zm-4.5 2.5c-1.378 0-2.5-1.121-2.5-2.5s1.122-2.5 2.5-2.5 2.5 1.121 2.5 2.5-1.122 2.5-2.5 2.5zm-9.5 1.5c-4.206 0-6.5-1.463-6.5-2.214v-2.327c1.535.954 3.835 1.541 6.5 1.541.536 0 1.054-.027 1.558-.073-.035-.305-.058-.613-.058-.927 0-.369.034-.729.082-1.085-.498.053-1.024.085-1.582.085-3.968 0-6.5-1.48-6.5-2.5v-2.041c1.535.954 3.835 1.541 6.5 1.541.958 0 1.867-.078 2.712-.219.574-.922 1.335-1.709 2.222-2.329-.956.297-2.48.549-4.935.549-3.968 0-6.5-1.48-6.5-2.5v-2.041c1.535.954 3.835 1.541 6.5 1.541s4.965-.588 6.5-1.541v3.041s-.018.053-.085.138c.635-.266 1.307-.463 2.014-.558.042-.19.071-.382.071-.58v-5.001c.001-2.565-3.653-4.5-8.499-4.5s-8.5 1.935-8.5 4.5v15.286c0 2.767 4.276 4.214 8.5 4.214 1.299 0 2.601-.138 3.784-.408-.519-.53-.967-1.13-1.323-1.788-.732.117-1.542.196-2.461.196zm0-20c3.968 0 6.5 1.48 6.5 2.5s-2.532 2.5-6.5 2.5-6.5-1.48-6.5-2.5 2.532-2.5 6.5-2.5z" fill="currentColor" /></svg>
                            </div>
                            Data Hosted in India
                        </div>
                        <div className="flex justify-center gap-3 text-muted font-mono text-sm items-center">
                            <div className="icon w-10 h-10 shadow-sm rounded-lg bg-white  content-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="text-tral w-5 h-5 mx-auto" id="Layer_1" viewBox="0 0 24 24" data-name="Layer 1"><path d="m12 6.276v-1.776c0-2.481-2.019-4.5-4.5-4.5s-4.5 2.019-4.5 4.5v1.776c-1.742.621-3 2.271-3 4.224v4c0 2.481 2.019 4.5 4.5 4.5h6c2.481 0 4.5-2.019 4.5-4.5v-4c0-1.953-1.258-3.602-3-4.224zm-4.5-4.276c1.378 0 2.5 1.122 2.5 2.5v1.5h-5v-1.5c0-1.378 1.122-2.5 2.5-2.5zm5.5 12.5c0 1.378-1.122 2.5-2.5 2.5h-6c-1.378 0-2.5-1.122-2.5-2.5v-4c0-1.378 1.122-2.5 2.5-2.5h6c1.378 0 2.5 1.122 2.5 2.5zm-4.5-2.5v1c0 .552-.448 1-1 1s-1-.448-1-1v-1c0-.552.448-1 1-1s1 .448 1 1zm8.5-5c0-.552.448-1 1-1h1.5c.827 0 1.5-.673 1.5-1.5v-.777c-.595-.346-1-.984-1-1.723 0-1.105.895-2 2-2s2 .895 2 2c0 .738-.405 1.376-1 1.723v.777c0 1.93-1.57 3.5-3.5 3.5h-1.5c-.552 0-1-.448-1-1zm7 15c0 1.105-.895 2-2 2s-2-.895-2-2c0-.738.405-1.376 1-1.723v-.777c0-.827-.673-1.5-1.5-1.5h-1.5c-.552 0-1-.448-1-1s.448-1 1-1h1.5c1.93 0 3.5 1.57 3.5 3.5v.777c.595.346 1 .984 1 1.723zm0-10c0 1.105-.895 2-2 2-.738 0-1.376-.405-1.723-1h-2.277c-.552 0-1-.448-1-1s.448-1 1-1h2.277c.346-.595.984-1 1.723-1 1.105 0 2 .895 2 2z" fill="currentColor" /></svg>
                            </div>
                            End-to-End Encrypted
                        </div>
                        <div className="flex justify-end gap-3 text-muted font-mono text-sm items-center">
                            <div className="icon w-10 h-10 shadow-sm rounded-lg bg-white  content-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="text-tral w-5 h-5 mx-auto" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" width="512" height="512"><path d="M17.994,2.286C16.086,.582,13.524-.23,10.956,.059,6.904,.517,3.59,3.782,3.075,7.822c-.374,2.931,.644,5.76,2.793,7.761,1.375,1.279,2.132,2.9,2.132,4.566v.161c0,2.035,1.655,3.69,3.69,3.69h.619c2.035,0,3.69-1.655,3.69-3.69v-.549c0-1.486,.687-2.906,1.932-3.998,1.95-1.708,3.068-4.173,3.068-6.763,0-2.56-1.096-5.007-3.006-6.714Zm-5.685,19.714h-.619c-.932,0-1.69-.758-1.69-1.69v-.161c0-.05-.001-.1-.002-.149h4.002v.31c0,.932-.759,1.69-1.69,1.69Zm4.304-7.741c-1.177,1.032-1.998,2.34-2.376,3.741h-4.548c-.42-1.431-1.258-2.765-2.458-3.881-1.671-1.556-2.463-3.759-2.171-6.043,.399-3.138,2.974-5.673,6.121-6.029,.278-.031,.554-.047,.828-.047,1.725,0,3.353,.617,4.652,1.778,1.486,1.328,2.339,3.231,2.339,5.222,0,2.013-.87,3.93-2.387,5.259Zm-.613-2.259c0,1.654-1.346,3-3,3v1c0,.552-.447,1-1,1s-1-.448-1-1v-1h-.268c-1.067,0-2.063-.574-2.598-1.499-.277-.478-.113-1.089,.364-1.366,.479-.278,1.09-.113,1.366,.365,.179,.308,.511,.5,.867,.5h2.268c.552,0,1-.449,1-1,0-.378-.271-.698-.644-.76l-3.041-.507c-1.342-.223-2.315-1.373-2.315-2.733,0-1.654,1.346-3,3-3v-1c0-.552,.447-1,1-1s1,.448,1,1v1h.268c1.067,0,2.063,.575,2.598,1.5,.277,.478,.113,1.089-.364,1.366-.48,.276-1.091,.113-1.366-.365-.179-.309-.511-.5-.867-.5h-2.268c-.552,0-1,.449-1,1,0,.378,.271,.698,.644,.76l3.041,.507c1.342,.223,2.315,1.373,2.315,2.733Z" fill="currentColor" /></svg>
                            </div>
                            DPIIT Startup India (In Progress)
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}