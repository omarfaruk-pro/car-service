
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";


export default async function ServiceDetails({ params }) {
    const { id } =await params;

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/services/${id}`);
    const data = await res.json();

    return (
        <section className="py-20">
            <div className="container">
                <div className="max-w-4xl mx-auto w-full rounded-2xl shadow-lg overflow-hidden">
                    <Link href={"/services"} className="btn btn-primary mt-6 mb-4 rounded-lg"><FaArrowLeft /> Back</Link>
                    <div className="w-full h-64 md:h-100 relative">
                        <Image
                            src={data?.img || ""}
                            alt={data?.title}
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="p-6 md:p-10">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                                {data?.title}
                            </h1>
                            <Link href={`/checkout/${id}`} className="btn btn-primary rounded-lg">
                                Booking For ${data?.price}
                            </Link>
                        </div>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            {data?.description}
                        </p>

                        <ul className="">
                            {data?.facilities?.map((fac, index) => (
                                <li key={index} className="flex items-center mb-2 gap-3 capitalize"><FaCheckCircle/> {fac}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
