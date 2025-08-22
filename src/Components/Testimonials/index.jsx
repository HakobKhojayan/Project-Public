import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { testimonials } from "../../datas/datas";
import Title from "../Title/Title";
import ImageTestimonials from "../../assets/testimon.svg";
import SwiperButtonPrev from "../../assets/buttonPrev.svg";
import SwiperButtonNext from "../../assets/buttonNext.svg";

export default function Testimonials() {
    return (
        <section className="overflow-hidden m-auto relative">
            <div className="mt-32 mb-22">
                <Title title="Testimonials" />
            </div>
            <div
                className="h-135 flex w-full max-md:h-120 items-center"
                style={{ backgroundImage: `url(${ImageTestimonials})` }}
            >
                <div className="w-262 m-auto max-w-[1082px] lg:w-[900px] relative">
                    <Swiper
                        modules={[Navigation]}
                        navigation={{
                            prevEl: ".custom-prev",
                            nextEl: ".custom-next",
                        }}
                        loop={true}
                        spaceBetween={20}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            1024: { slidesPerView: 2 },
                        }}
                    >
                        {testimonials.map((item, e) => (
                            <SwiperSlide key={e}>
                                <div className="bg-white w-117 lg:w-105 max-md:w-95 h-63 max-md:67 p-6 rounded-xl shadow-md flex flex-wrap gap-7">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-19 h-19 rounded-full"
                                    />
                                    <div>
                                        <h3 className="text-xl font-semibold">{item.name}</h3>

                                        <div className="flex justify-center gap-1 my-2">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <svg
                                                    key={i}
                                                    xmlns="../../assets/Star.svg"
                                                    viewBox="0 0 20 20"
                                                    fill={i < item.stars ? "#138CA1" : "#71D3E3"}
                                                    className="w-4 h-4"
                                                >
                                                    <path d="M10 1.5l2.6 5.26 5.8.84-4.2 4.09.99 5.77L10 14.77l-5.19 2.73.99-5.77-4.2-4.09 5.8-.84L10 1.5z" />
                                                </svg>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="w-107 text-[#556987] text-lg/7 testimon">
                                        {item.text}
                                    </p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    <div
                        className="custom-prev absolute left-[-60px] top-1/2 -translate-y-1/2 z-50 
                       xl:left-[-50px] lg:left-[-40px] max-md:left-[-15px] 
                       max-sm:-[-5px] cursor-pointer"
                    >
                        <img src={SwiperButtonPrev} alt="prev" className="w-3 h-5" />
                    </div>
                    <div
                        className="custom-next absolute right-[-20px] top-1/2 -translate-y-1/2 z-50 
                       xl:right-[-10px] lg:right-[-10px] max-md:right-[85px] 
                       max-sm:-[-5px] cursor-pointer"
                    >
                        <img src={SwiperButtonNext} alt="next" className="w-3 h-5" />
                    </div>
                </div>
            </div>
        </section>
    );
}
