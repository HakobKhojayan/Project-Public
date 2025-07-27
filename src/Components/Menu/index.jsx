import { useEffect, useState } from "react";
import Logo from "../../assets/logo.png";
import MobiLogo from "../../assets/Menu_icon.svg"
import { Element, Link, scroller } from "react-scroll";
import Close from "../../assets/close.svg"
import Hero from "../Hero";


export default function Menu() {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => setIsOpen(!isOpen)
    useEffect(() => {
        if (window.scrollY === 0) {
            setTimeout(() => {
                scroller.scrollTo("Home", {
                    duration: 500,
                    delay: 0,
                    smooth: true,
                    offset: 1,
                });
            }, 100); // 100 միլիվայրկյան ուշացում
        }
    }, []);


    const menuName = [
        {
            id: 1,
            to: "Home",
            li: "Home"
        },
        {
            id: 2,
            to: "About",
            li: "About"
        },
        {
            id: 3,
            to: "Services",
            li: "Services"
        },
        {
            id: 4,
            to: "Testimonials",
            li: "Testimonials"
        },
        {
            id: 5,
            to: "Why Us",
            li: "Why Us"
        },
        {
            id: 6,
            to: "Contact Us",
            li: "Contact Us"
        },
    ];

    return (
        <div className=" m-auto">
            <div className="border-b-2 border-[#556987] fixed w-full px-4 py-3  bg-[rgb(157,151,158,0.2)]">
                <div className="flex justify-between items-center max-w-[1248px] m-auto">
                    <img src={Logo} alt="logo" className="w-28 h-13" />
                    <nav className="max-md:hidden">
                        <ul className="flex flex-row gap-10">
                            {menuName.map((e, index) => (
                                <li key={e.id}>
                                    <Link
                                        to={e.to}
                                        smooth={true}
                                        spy={true}
                                        duration={500}
                                        offset={-60}
                                        className={`cursor-pointer text-base leading-6 hover:underline underline-offset-18 transition-all decoration-[#138CA1]
                                             ${index >= menuName.length - 3 ? "text-white" : "text-[#556987]"
                                            }`}
                                        activeClass={`underline underline-offset-18 decoration-[#138CA1] font-semibold
                                             ${index >= menuName.length - 3 ? "text-white " : "text-[#556987]"
                                            }`}
                                    >
                                        {e.li}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <button onClick={toggleMenu} className="transform transition-transform duration-600 ease-in-out md:hidden">
                        <img src={MobiLogo} alt="mobileIcon" className="w-8 h-8 cursor-pointer" />
                    </button>
                </div>
            </div>
            <div>
                <div
                    className={`fixed left-0 bottom-0 w-full h-full bg-white z-50 transform transition-transform duration-500 ease-in-out md:hidden ${isOpen ? 'translate-y-0' : 'translate-y-full'
                        }`}
                >
                    <div className="flex justify-end items-center absolute right-5 top-5">
                        <button onClick={toggleMenu}>
                            <img src={Close} alt="close" className="w-9 h-9 cursor-pointer" />
                        </button>
                    </div>
                    <nav>
                        <ul className="flex flex-col items-center pt-6">
                            {menuName.map((e) => (
                                <li key={e.id} className="border-b w-full text-center">
                                    <Link
                                        to={e.to}
                                        smooth={true}
                                        spy={true}
                                        duration={300}
                                        offset={-29}
                                        className="cursor-pointer text-[#556987] text-base block pt-8 pb-3 font-medium hover:text-[#138CA1] hover:bg-[#71D3E34D]"
                                        activeClass="text-[#138CA1] bg-[#71D3E34D]"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {e.li}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
            <Element name="Home">
                <Hero />
            </Element>

            <Element name="About" className="h-120 flex items-center justify-center">
                <h2 className="text-4xl">About</h2>
            </Element>

            <Element name="Services" className="h-120 flex items-center justify-center">
                <h2 className="text-4xl">Services</h2>
            </Element>
            <Element name="Testimonials" className="h-120 flex items-center justify-center">
                <h2 className="text-4xl">Tesitmonials</h2>
            </Element>
            <Element name="Why Us" className="h-120 flex items-center justify-center">
                <h2 className="text-4xl">Why Us</h2>
            </Element>
            <Element name="Contact Us" className="h-240 flex items-center justify-center">
                <h2 className="text-4xl">Contact Us</h2>
            </Element>
        </div >
    );
}