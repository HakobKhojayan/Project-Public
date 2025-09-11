import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { testimonials } from "../../datas/datas";
import Title from "../Title/Title";
import ImageTestimonials from "../../assets/testimon.svg";
import SwiperButtonPrev from "../../assets/buttonPrev.svg";
import SwiperButtonNext from "../../assets/buttonNext.svg";
import ImageTestimonilasMobile from "../../assets/TestimonialsMobile.svg"
import { useBackgroundImage } from "../../hooks/Window";

export default function Testimonials() {
    const bg = useBackgroundImage(ImageTestimonilasMobile, ImageTestimonials)
    return (
        <section className="overflow-hidden m-auto relative">
            <div className="mt-32 mb-22 max-xxss:mt-23 max-xxss:mb-13">
                <Title title="Testimonials" />
            </div>
            <div className="h-135 flex w-full xxss:w-full max-xxss:overflow-hidden max-md:overflow-hidden max-sm:overflow-hidden max-md:h-120 items-center bg-cover"
                style={{ backgroundImage: `url(${bg})` }}
            >
                <div className="w-262 max-xxss:w-full m-auto max-w-[1082px] relative">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation={{
                            prevEl: ".custom-prev",
                            nextEl: ".custom-next",
                        }}
                        loop={true}
                        spaceBetween={20}
                        slidesPerView={1}
                        breakpoints={{
                            0: { autoplay: { delay: 3000 }, },
                            385: { autoplay: false },
                            1024: { slidesPerView: 2 }
                        }}
                    >
                        {testimonials.map((item, e) => (
                            <SwiperSlide key={e}>
                                <div className="m-auto bg-white w-117 lg:w-105 max-md:w-95 md:w-95 max-xxss:w-75 xxss:w-75  h-63 max-md:h-67 p-6 max-sm:ml-16 max-xxss:ml-2 xxss:ml-30 max-sm:w-86 rounded-xl shadow-md flex flex-wrap gap-7">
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
                        className="w-7 h-7 custom-prev absolute top-1/2 left-0 right-100 lg:right-248 md:right-150 sm:right-110 max-sm:right-122 botton-0 m-auto z-50 cursor-pointer max-xxss:hidden"
                    >
                        <img src={SwiperButtonPrev} alt="prev" className="w-3 h-5" />
                    </div>
                    <div
                        className="w-7 h-7 custom-next absolute top-1/2 left-108 lg:left-248 md:left-150 sm:left-115 max-sm:left-66 right-0 botton-0 m-auto z-50 cursor-pointer max-xxss:hidden"
                    >
                        <img src={SwiperButtonNext} alt="next" className="w-3 h-5" />
                    </div>
                </div>
            </div>
        </section>
    );
}
