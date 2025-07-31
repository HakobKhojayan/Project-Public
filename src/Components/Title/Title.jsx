import Line from "../../assets/Line.svg"

export default function Title({title}) {
    return (
        <div>
            <h1 className=" text-3xl lg:text-2xl leading-8 font-semibold">{title}</h1>
            <img src={Line} alt="Line" className="mt-2 max-md:block max-md:m-auto max-md:mt-2"/>
        </div>
    )
}