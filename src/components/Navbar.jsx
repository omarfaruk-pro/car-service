"use client"
import { signOut, useSession } from 'next-auth/react';
import Image from 'next/image'
import Link from 'next/link'
import { FaBarsStaggered } from "react-icons/fa6";


export default function Navbar() {
    const { status, data: userSession } = useSession();

    const navlink = <>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/services">Services</Link></li>
        {
            status === "authenticated" && (
                <>
                    <li><Link href="/my-bookings">My Bookings</Link></li>
                    <li><Link href="/add-service">Add Service</Link></li>
                </>
            )
        }
    </>
    return (
        <>
            <header className=" bg-base-100 shadow-sm">
                <div className="container navbar">
                    <div className="navbar-start">
                        
                        <Link href="/" className="h-10 w-10 md:h-15 md:w-15 lg:h-20 lg:w-20 relative">
                            <Image fill src="/globe.svg" alt="logo" />
                        </Link>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="flex gap-8 text-xl px-1">
                            {navlink}
                        </ul>
                    </div>
                    <div className="navbar-end gap-4">
                        {
                            status === "authenticated" ? (
                                <button onClick={() => signOut()} className="btn">Logout</button>
                            ) : (
                                <Link href="/login" className="btn">Login</Link>
                            )
                        }
                        {
                            userSession?.user?.image && <Image src={userSession?.user?.image} alt="profile" width={40} height={40} className="rounded-full" />
                        }
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <FaBarsStaggered />
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                {navlink}
                            </ul>
                        </div>

                    </div>
                </div>
            </header>
        </>
    )
}
