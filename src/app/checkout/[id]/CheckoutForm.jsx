"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import Image from "next/image";
import Loading from "@/app/loading";

export default function CheckoutForm({ user, serviceId }) {
    const router = useRouter();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchService = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/services/${serviceId}`);
            const data = await res.json();
            setService(data);
        };
        fetchService();
    }, [serviceId]);



    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        const form = e.target;
        const date = form.date.value;
        const phone = form.phone.value;
        const notes = form.notes.value;
        const booking = {
            serviceId,
            serviceName: service.title,
            servicePrice: service.price,
            serviceImg: service.img || "",
            userName: user.name,
            userEmail: user.email,
            userPhone: phone,
            userNotes: notes,
            bookingDate: date,
            createdAt: new Date(),
        };

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/bookings`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(booking),
            });

            const data = await res.json();
            if (res.ok) {
                Swal.fire("Success!", "Booking confirmed!", "success");
                router.push("/my-bookings");
                setLoading(false);
            } else {
                Swal.fire("Error", data.message || "Something went wrong", "error");
                setLoading(false);
            }
        } catch (error) {
            Swal.fire("Error", "Something went wrong", "error");
            setLoading(false);
        }

    };

    if (!service) return <Loading/>;

    return (
        <section className="py-20">
            <div className="container mx-auto max-w-xl">
                <h2 className="text-2xl font-bold text-center mb-6">Checkout</h2>

                <div className="p-4 bg-gray-50 rounded-lg mb-6">
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>

                    <Image src={service.img} alt={service.title} width={800} height={400} className="my-4 mx-auto" />
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className="text-gray-600">Price: ${service.price}</p>

                    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                        <div>
                            <input
                                type="date"
                                name="date"
                                required
                                className="input w-full"
                            />
                        </div>
                        <div>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                required
                                className="input w-full"
                            />
                        </div>
                        <div>
                            <textarea
                                name="notes"
                                placeholder="Additional Notes"
                                className="input w-full resize-none"
                                rows={4}
                            />
                        </div>
                        <button disabled={loading} type="submit" className={`btn btn-primary w-full ${loading ? "opacity-70 cusor-not-allowed" : "cursor-pointer"}`}>Book Now</button>
                    </form>
                </div>
            </div>
        </section>
    );
}
