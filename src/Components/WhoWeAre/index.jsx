import WhoWeAreImage from "../../assets/About.svg"
import { whoWeAreData } from "../../datas/datas"
import Title from "../Title/Title"
import "./WhoWeAre.css"

export default function WhoWeAre() {

  return (
    <div className="m-auto max-w-[1440px] mt-37 max-md:mt-15 px-4">
      <section className="flex justify-between gap-18 max-md:gap-0 max-w-[1213px] m-auto max-md:flex-wrap-reverse">

        <div className="md:w-1/2 mt-22 max-md:mt-8">
          <img
            src={WhoWeAreImage}
            alt="About"
            className="h-92"
          />
        </div>
        <div className="m-auto md:w-1/2 flex flex-col gap-12 max-md:gap-7 md:text-xl all">
          <div className="mb-3 max-md:text-center">
            <Title title="Who We Are" />
          </div>
          {whoWeAreData.map((e) => {
            return (
              <p key={e.id}>{e.text}</p>
            )
          })}
        </div>
      </section>
    </div>
  )
}
