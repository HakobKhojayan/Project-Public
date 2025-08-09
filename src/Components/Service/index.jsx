import { servicesData } from "../../datas/datas";
import ServiceCard from "../ServiceCard/ServiceCard";
import Title from "../Title/Title";


export default function Services() {
    return (
        <div className="m-auto max-w-[1440px]">
            <section className="m-auto max-w-[1221px]">
                <div className="mt-27 mb-22 m-auto w-20">
                    <Title title="Services" />
                </div>
                <div className="grid grid-cols-1 gap-20 sm:grid-cols-1 md:grid-cols-2 justify-items-center lg:grid-cols-3">
                    {servicesData.map((service, e) => (
                        <ServiceCard key={e} icon={service.icon} title={service.title} items={service.items} />
                    ))}
                </div>
            </section>
        </div>
    );
};