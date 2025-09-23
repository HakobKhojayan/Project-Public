import { servicesData } from "../../datas/datas";
import ServiceCard from "../ServiceCard/ServiceCard";
import Title from "../Title/Title";


export default function Services() {
    return (
        <div className="m-auto max-w-[1440px]">
            <section className="m-auto max-w-[1221px]">
                <div className="md:mt-27 max-xxss:mt-5 xxss:mt-14 max-xxss:mb-10 mb-17 m-auto w-20">
                    <Title title="Services" />
                </div>
                    <div className="flex flex-wrap justify-center gap-15">
                        {servicesData.map((service, e) => (
                            <ServiceCard key={e} icon={service.icon} title={service.title} items={service.items} />
                        ))}
                    </div>
            </section>
        </div>
    );
};