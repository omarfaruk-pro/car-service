"use client"

import { uploadImageToImgbb } from "@/lib/uploadImg";
import Image from "next/image";
import { useState } from "react";
import { FaUpload } from "react-icons/fa";
import Swal from "sweetalert2";

export default function AddService() {
    const [upload, setUpload] = useState(null);
    const [loading, setLoading] = useState(false);

    const imgUp = async(e) => {
        const file = e.target.files[0];
        const uploaded =await uploadImageToImgbb(file);
        setUpload(uploaded);
    }
    const handleAddService = async(e) => {
        setLoading(true);
        e.preventDefault();
        const title = e.target.title.value;
        const price = e.target.price.value;
        const facilitiesStr = e.target.facilities.value;
        const description = e.target.description.value;
        const facilities = facilitiesStr.split(',').map(facility => facility.trim());
        const img = upload;
        const createdAt= new Date();
        const payload = { title, price, facilities, description, img, createdAt };

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/services`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await res.json();
            if(data.insertedId){
                Swal.fire({
                    icon: 'success',
                    title: 'Service added successfully',
                    timer: 1500
                })
                setLoading(false);
                e.target.reset();
                setUpload(null);
            }
        } catch (err) {
            console.error("Error adding service:", err);
            setLoading(false);
        }
    }
    return (
        <div className="py-10">
            <form
                onSubmit={handleAddService}
                className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 space-y-4"
            >
                <h2 className="text-xl font-bold text-gray-800">Add Service</h2>

                <div>
                    <label htmlFor="img" className="inline-flex items-center justify-center border border-gray-300 rounded-md h-25 w-25   cursor-pointer">
                        {
                            !upload && <FaUpload className="text-gray-600"></FaUpload>
                        }
                        {
                            upload && <Image src={upload} alt="service" width={100} height={100} />
                        }
                    </label>
                    <input
                        type="file"
                        name="img"
                        id="img"
                        onChange={imgUp}
                        className="input mt-1 block w-full"
                        hidden
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium">Name</label>
                    <input
                        type="text"
                        name="title"
                        required
                        className="input mt-1 block w-full"
                        placeholder="Enter your name"
                    />
                </div>


                <div>
                    <label className="block text-sm font-medium">Price</label>
                    <input
                        type="text"
                        name="price"
                        className="input mt-1 block w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium">Facilities(Separete with comma)</label>
                    <textarea
                        name="facilities"
                        rows="4"
                        className="input mt-1 block w-full h-auto whitespace-pre-wrap"
                    ></textarea>
                </div>

                <div>
                    <label className="block text-sm font-medium">Description</label>
                    <textarea
                        name="description"
                        rows="4"
                        className="input mt-1 block w-full h-auto whitespace-pre-wrap"
                    ></textarea>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`btn btn-primary w-full ${loading && "opacity-70 cursor-not-allowed"}`}
                >
                    {loading ? "Adding..." : "Add Service"}
                </button>
            </form>
        </div>
    )
}
