import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'

export default function Footer() {
    return (
        <>
            <footer className="bg-gray-50">
                <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
                    <div className="flex justify-center text-teal-600">
                        <Image src="/globe.svg" alt="logo" width={100} height={100} />
                    </div>

                    <p className="mx-auto mt-6 max-w-md text-center leading-relaxed">
                        Reliable and trusted car service.
                    </p>

                    <ul className="mt-12 flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-12">
                        <li>
                            <Link className="text-gray-700 transition hover:text-gray-700/75" href="/"> Home </Link>
                        </li>

                        <li>
                            <Link className="text-gray-700 transition hover:text-gray-700/75" href="/services"> Services </Link>
                        </li>

                        <li>
                            <Link className="text-gray-700 transition hover:text-gray-700/75" href="/my-bookings"> My Bookings </Link>
                        </li>

                    </ul>

                    <ul className="mt-12 flex justify-center gap-6 md:gap-8">
                        <li>
                            <a
                                href="#"
                                rel="noreferrer"
                                target="_blank"
                                className="text-gray-700 transition hover:text-gray-700/75"
                            >
                                <span className="sr-only">Facebook</span>
                                <FaFacebook/>
                            </a>
                        </li>

                        <li>
                            <a
                                href="#"
                                rel="noreferrer"
                                target="_blank"
                                className="text-gray-700 transition hover:text-gray-700/75"
                            >
                                <span className="sr-only">Instagram</span>
                                <FaInstagram/>
                            </a>
                        </li>

                        <li>
                            <a
                                href="#"
                                rel="noreferrer"
                                target="_blank"
                                className="text-gray-700 transition hover:text-gray-700/75"
                            >
                                <span className="sr-only">Twitter</span>
                                <FaTwitter/>
                            </a>
                        </li>

                        <li>
                            <a
                                href="#"
                                rel="noreferrer"
                                target="_blank"
                                className="text-gray-700 transition hover:text-gray-700/75"
                            >
                                <span className="sr-only">GitHub</span>
                                <FaGithub/>
                            </a>
                        </li>

                        <li>
                            <a
                                href="#"
                                rel="noreferrer"
                                target="_blank"
                                className="text-gray-700 transition hover:text-gray-700/75"
                            >
                                <span className="sr-only">Linkedin</span>
                                <FaLinkedin/>
                            </a>
                        </li>
                    </ul>
                </div>
            </footer>
        </>
    )
}
