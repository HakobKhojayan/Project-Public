import Line from "../../assets/Line.svg"

export default function Title({title}) {
    return (
        <div className="max-w-50 m-auto">
            <h1 className="text-3xl max-md:text-center lg:text-2xl leading-8 font-semibold max-md:text-center">{title}</h1>
            <img src={Line} alt="Line" className="mt-3 max-md:block max-md:m-auto max-md:m-auto max-md:mt-3"/>
        </div>
    )
}