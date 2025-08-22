import Link from 'next/link'
import React from 'react'

export default function Hero() {
    return (
        <>
            <section
                className="hero h-140 sm:min-h-[40rem]"
                style={{
                    backgroundImage:
                        "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
                }}
            >
                <div className="hero-overlay bg-[rgba(0,0,0,0.8)]"></div>
                <div className="hero-content text-white text-center">
                    <div className="max-w-3xl">
                        <h1 className="mb-5 text-3xl md:text-5xl font-bold">Expert Car Care You Can Trust</h1>
                        <p className="mb-5">
                            Keep your vehicle in peak condition with our professional car services. From routine maintenance and diagnostics to engine repair and brake checks, our experienced technicians ensure your car runs safely and smoothly. Quality service, honest pricing, and fast turnaround — because your car deserves the best.
                        </p>

                        <Link href="/services" className="btn btn-primary rounded-lg">Book Services</Link>
                    </div>
                </div>
            </section>
        </>
    )
}
