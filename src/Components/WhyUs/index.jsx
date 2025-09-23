import { whyUSData } from "../../datas/datas";
import Title from "../Title/Title";



export default function WhyUs() {
    return (
        <section className="mt-22 max-xxss:mt-13">
            <div className="max-w-[1440px] m-auto">
                <div>
                    <Title title="Why US" />
                </div>
                <div className="flex flex-wrap justify-center max-xxs:justify-center mt-16 gap-8">
                    {whyUSData.map((item, e) => (
                        <div key={e} className="w-65 h-45 max-sm:w-86 xxss:w-70 max-xxss:w-70 bg-[#F1F3FA] rounded-xl">
                            <div className="mt-5 flex justify-center">
                                <img src={item.icon} />
                            </div>
                            <div className="my-5 mx-8">
                                <p className="text-xl/7 text-[#556987] font-normal max-sm:px-5 text-center">{item.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
