import Map from "../Map/map";
import Title from "../Title/Title";
import { contacts } from "../../datas/datas";


export default function ContactUs() {
  return (
    <div>
      <div className="mt-35 mb-7">
        <Title title="Contact Us" />
      </div>
      <div>
        <Map />
      </div>
      <div>
        <div className="my-20 mx-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            {contacts.map(({ id, title, value, href, icon }) => (
              <a
                key={id}
                href={href}
                target={title === "Address" ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition"
              >
                <div className="bg-[#138CA1] p-4 rounded-md text-white">
                  <img src={icon} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{title}</h3>
                  <p className="text-gray-600">{value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
