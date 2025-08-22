"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FaEdit, FaTrash } from "react-icons/fa";
import Image from "next/image";
import Swal from "sweetalert2";
import Loading from "../loading";
import Link from "next/link";

export default function MyBookings() {
    const { data: sessionData, status } = useSession();
    const router = useRouter();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // session loading
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    const fetchBookings = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/bookings?email=${sessionData.user.email}`, { cache: "no-store" });
            const data = await res.json();
            setBookings(data);
        } catch (err) {
            console.error(err);
            Swal.fire("Error", "Failed to fetch bookings", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (status === "authenticated") {

            fetchBookings();
        }
    }, [status, sessionData]);

    const handleDelete = async (id) => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/bookings/${id}`, { method: "DELETE" });
        fetchBookings();
        if (res?.ok) {
            Swal.fire("Success", "Booking deleted successfully", "success");
        }
    }

    if (status === "loading" || loading) return <Loading />;

    return (
        <section className="py-20">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-2xl font-bold mb-6">My Bookings</h2>

                <div className="overflow-x-auto">
                    <table className="table-auto min-w-4xl w-full border border-gray-200">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="px-4 py-2">#</th>
                                <th className="px-4 py-2 text-left">Service</th>
                                <th className="px-4 py-2">Price</th>
                                <th className="px-4 py-2">Date</th>
                                <th className="px-4 py-2">Phone</th>
                                <th className="px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                !bookings.length && (
                                    <tr>
                                        <td colSpan="6" className="px-4 py-2 text-center">
                                            No bookings found
                                        </td>
                                    </tr>
                                )
                            }
                            {bookings.map((booking, index) => (
                                <tr key={booking._id} className="border-t border-gray-200">
                                    <td className="px-4 py-2 text-center">{index + 1}</td>
                                    <td className="px-4 py-2 flex items-center space-x-2">
                                        {booking.serviceImg && (
                                            <Image
                                                src={booking.serviceImg}
                                                alt={booking.serviceName}
                                                width={100}
                                                height={100}
                                                className="rounded"
                                            />
                                        )}
                                        <span>{booking.serviceName}</span>
                                    </td>
                                    <td className="px-4 py-2 text-center">${booking.servicePrice}</td>
                                    <td className="px-4 py-2 text-center">{booking.bookingDate}</td>
                                    <td className="px-4 py-2 text-center">{booking.userPhone}</td>
                                    <td className="px-4 py-2 text-center">
                                        <div className="flex justify-center space-x-2">
                                            <Link
                                                href={`/my-bookings/${booking._id}`}
                                                className="text-blue-500 hover:text-blue-700"
                                                title="Edit Booking">
                                                <FaEdit />
                                            </Link>
                                            <button
                                                className="text-red-500 hover:text-red-700"
                                                title="Delete Booking"
                                                onClick={() => handleDelete(booking._id)}
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}
