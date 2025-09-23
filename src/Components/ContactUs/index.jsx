import Map from "../Map/map";
import Title from "../Title/Title";
import { contacts } from "../../datas/datas";


export default function ContactUs() {
  return (
    <div id="contact" className="max-w-360 m-auto relative">
      <div className="mt-35 max-xxs:mt-20 max-md:mt-20 max-xxss:mt-15 xl:mb-11 md:mb-30 sm:mb-96 xxss:mb-110 max-xxss:mb-115 mddd:mb-50">
        <Title title="Contact Us" />
      </div>
      <div>
        <Map />
      </div>
      <div>
        <div className="my-23 m-auto flex justify-around items-center md:flex-row xxss:flex-col max-xxss:flex-col gap-10 pl-10 max-xxss:my-15 max-xxs:my-9 max-lg:my-8 max-lg:mt-12">
          {contacts.map(({ id, title, value, href, icon }) => (
            <div key={id} className="w-79 h-21">
              <a
                href={href}
                target={title === "Address" ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition"
              >
                <div className="w-15 h-15 bg-[#138CA1] p-4 rounded-md text-white">
                  <img src={icon} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{title}</h3>
                  <p className="text-gray-600">{value}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
