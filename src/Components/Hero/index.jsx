import { useState } from "react";
import MobileHeroImage from "../../assets/imageMobi.png"
import "./hero.css";

export default function Hero() {
    const [isOpen, setIsOpen] = useState(false)


    return (
        <div
            className="max-w-[1440px] m-auto pt-10 pb-10 xl:h-[806px] md:h-[500px] lg:h-[650px] md:bg-no-repeat md:bg-right md:bg-size-[65%_100%] lg:bg-size-[620px_100%] xl:bg-size-[750px_100%] md:bg-[url('/image.png')]"
        >
            <div className="mx-auto md:px-4 lg:pl-4 xl:pl-37 md:pl-1 md:pt-31 max-md:mt-16">
                <div className="max-md:px-4">
                    <h1 className="text-2xl lg:text-4xl font-semibold text-gray-800 xl:text-5xl max-md:leading-[45px] every">
                        We convert your ideas<br />into live successful<br />projects!
                    </h1>

                    <p className="text-base text-gray-700 xl:pt-6 lg:text-xl mt-4 md:mt-8 md:text-sm every">
                        Every step done by our team has the ability to <br className="hidden max-md:block" /> shape <br className="hidden md:block" />
                        a new tomorrow! We believe that trust <br className="hidden max-md:block" /> should be <br className="hidden md:block" />
                        the foundation of every cooperation.
                    </p>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="bg-[#138CA1] text-white text-md px-6 py-3 rounded mt-6 lg:text-xl lg:px-10 lg:py-4 max-md:mt-8 md:text-xs every"
                    >
                        Contact Us
                    </button>
                </div>
                <img
                    src={MobileHeroImage}
                    alt="Illustration"
                    className="md:hidden w-full max-md:h-[500px] max-sm:h-[375px]"
                />

            </div>
        </div>
    );
}
