import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { testimonials } from '../../datas/datas';
import Title from '../Title/Title';
import ImageTestimonials from "../../assets/testimon.svg"


export default function Testimonials() {
    return (
        <div className='m-auto max-w-[1440px]'>
            <div className="mt-32 mb-22 m-auto">
                <Title title="Testimonials" />
            </div>
            <div className='h-135 flex items-center' style={{
                backgroundImage: `url(${ImageTestimonials})`
            }}>
                <section className="w-262 m-auto">
                    <div className="m-auto">
                        <Swiper
                            modules={[Navigation]}
                            loop={true}
                            navigation
                            spaceBetween={30}
                            slidesPerView={2}
                        >
                            {testimonials.map((item, e) => (
                                <SwiperSlide key={e}>
                                    <div className="bg-white w-117 h-63 p-6 rounded-xl shadow-md">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                                        />
                                        <h3 className="text-lg font-medium">{item.name}</h3>
                                        <div className="text-[#138CA1] my-2">
                                            {'★'.repeat(item.stars)}
                                        </div>
                                        <p className="text-gray-600">{item.text}</p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </section>
            </div>
        </div>
    );
}
