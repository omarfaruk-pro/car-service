"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";
import Loading from "@/app/loading";



export default  function BookingEdit() {
    const {id} = useParams();
    const router = useRouter();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchBookings = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/bookings/${id}`);
            const data = await res.json();
            setBooking(data);
        };
        fetchBookings();
    }, [id]);



    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        const form = e.target;
        const date = form.date.value;
        const phone = form.phone.value;
        const notes = form.notes.value;
        const bookingUpdate = {
            userPhone: phone,
            userNotes: notes,
            bookingDate: date,
        };

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/bookings/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bookingUpdate),
            });

            const data = await res.json();
            if (res.ok) {
                Swal.fire("Success!", "Booking Updated!", "success");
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

    if (!booking) return <Loading/>;

    return (
        <section className="py-20">
            <div className="container mx-auto max-w-xl">
                <h2 className="text-2xl font-bold text-center mb-6">Edit {booking.serviceName}</h2>

                <div className="p-4 bg-gray-50 rounded-lg mb-6">
                    <p><strong>Name:</strong> {booking.userName}</p>
                    <p><strong>Email:</strong> {booking.userEmail}</p>
                    
                    <h3 className="text-xl font-semibold">{booking.serviceName}</h3>
                    <p className="text-gray-600">Price: ${booking.servicePrice}</p>

                    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                        <div>
                            <input
                                type="date"
                                name="date"
                                required
                                className="input w-full"
                                defaultValue={booking.bookingDate}
                            />
                        </div>
                        <div>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                required
                                defaultValue={booking.userPhone}
                                className="input w-full"
                            />
                        </div>
                        <div>
                            <textarea
                                name="notes"
                                placeholder="Additional Notes"
                                className="input w-full resize-none"
                                defaultValue={booking.userNotes}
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
