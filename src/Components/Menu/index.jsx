import Logo from "../../assets/logo.png";
import MobiLogo from "../../assets/Menu_icon.svg"
import { Element, Link } from "react-scroll";


export default function Menu() {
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
            to: "Tesitmonials",
            li: "Tesitmonials"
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
            <div className="border-y-2 border-[#556987] fixed w-full p-4">
                <div className="flex justify-between items-center max-w-[1440px] m-auto">
                    <img src={Logo} alt="logo" className="w-28 h-13" />
                    <nav className="max-md:hidden">
                        <ul className="flex flex-row gap-10">
                            {menuName.map((e) => (
                                <li key={e.id}>
                                    <Link
                                        to={e.to}
                                        smooth={true}
                                        spy={true}
                                        duration={500}
                                        offset={-60}
                                        className="cursor-pointer text-[#556987] text-base leading-6 hover:underline underline-offset-18 transition-all decoration-[#138CA1] "
                                        activeClass="underline underline-offset-18 decoration-[#138CA1] font-semibold"
                                    >
                                        {e.li}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="md:hidden">
                        <img src={MobiLogo} alt="mobileIcon" className="w-8 h-8" />
                    </div>
                </div>
            </div>
            <Element name="Home" className="h-120 flex items-center justify-center">
                <h1 className="text-5xl">Home</h1>
            </Element>

            <Element name="About" className="h-120 flex items-center justify-center">
                <h2 className="text-4xl">About</h2>
            </Element>

            <Element name="Services" className="h-120 flex items-center justify-center">
                <h2 className="text-4xl">Services</h2>
            </Element>
            <Element name="Tesitmonials" className="h-120 flex items-center justify-center">
                <h2 className="text-4xl">Tesitmonials</h2>
            </Element>
            <Element name="Why Us" className="h-120 flex items-center justify-center">
                <h2 className="text-4xl">Why Us</h2>
            </Element>
            <Element name="Contact Us" className="h-240 flex items-center justify-center">
                <h2 className="text-4xl">Contact Us</h2>
            </Element>
        </div>
    );
}