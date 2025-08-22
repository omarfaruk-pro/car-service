
import ServiceCard from '@/components/ServiceCard';

export default async function ServicePage() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/services`, { cache: "no-store" });
    const data = await res.json();
    return (
        <>
            <section className="py-20">
                <div className="container">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold mb-4">Explore Our All Services</h2>
                        <p>The majority have suffered alteration in some form</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
                        {
                            data.map((item) => (
                                <ServiceCard key={item._id} item={item}></ServiceCard>
                            ))
                        }
                    </div>
                </div>
            </section>
        </>
    )
}
