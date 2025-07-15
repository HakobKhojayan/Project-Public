import Menu from "../../Components/Menu";
import { Element } from "react-scroll";

export default function Home() {
    return (
        <div className="flex flex-col">
            <div>
                <Menu />
            </div>
            <div>
                <p>Home</p>
            </div>
            <Element name="Home" className="h-screen bg-blue-100 flex items-center justify-center">
                <h1 className="text-5xl">Home</h1>
            </Element>

            <Element name="About" className="h-screen bg-green-100 flex items-center justify-center">
                <h2 className="text-4xl">About</h2>
            </Element>

            <Element name="Services" className="h-screen bg-yellow-100 flex items-center justify-center">
                <h2 className="text-4xl">Servi</h2>
            </Element>
        </div>
    )
}