import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import emailjs from "@emailjs/browser";
import MapIcon from "../../assets/map.svg";
import Input from "../input/input";
import Button from "../button/button";
import { inputs as rawInputs } from "../../datas/datas";

const style1="absolute right-0 m-auto bottom-18 lg:bottom-14 mddd:bottom-100 xxss:bottom-70 max-xxss:bottom-70 md:top-20 bg-[#138CA1] rounded-l-2xl xl:w-189 xl:h-154 lg:w-130 lg:h-120 lg:max-xl:w-155 mddd:w-135 md:w-140 md:h-116 sm:w-120 xxss:w-[90%] xxss:h-116 max-xxss:w-[90%] max-xxss:h-116 shadow-xl"

const contactSchema = yup.object().shape({
  phone: yup
    .string()
    .required("լռացրեք դաշտը")
    .matches(/^[0-9]+$/, "միայն թվեր"),
  reply_to: yup.string().required("լռացրեք դաշտը").email("ճիշտ լռացրեք դաշտը"),
  message: yup
    .string()
    .required("լռացրեք դաշտը")
    .test("maxWords", "30 բառից ոչ ավել", (value) => {
      if (!value) return true;
      return value.trim().split(/\s+/).length <= 30;
    }),
});


export default function ContactSection() {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyDVWWcr02Kvou9APFn0dAg-Re8MEaIl7hk",
  });

  const center = useMemo(() => ({ lat: 40.185963, lng: 44.515012 }), []);

  const formRef = useRef(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: yupResolver(contactSchema),
    mode: "onChange",
  });

  const [showModal, setShowModal] = useState(false);

  const onSubmit = async () => {
    try {
      await emailjs.sendForm(
        "service_7cfb199",
        "template_42a3gwn",
        formRef.current,
        { publicKey: "gsvXieQwmXjBcaSje" }
      );
      reset();
      setShowModal(true);
    } catch (err) {
      console.error(err);
      alert("նամակը չի ուղարկվել");
    }
  };

  const mapStyles = [
    { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
    { featureType: "transit", stylers: [{ visibility: "off" }] },
    { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
    { featureType: "administrative", elementType: "labels", stylers: [{ visibility: "off" }] },
    { featureType: "water", stylers: [{ color: "#aadaff" }] },
    { featureType: "landscape", stylers: [{ color: "#f7f7f7" }] },
  ];

  if (!isLoaded) return <div>Loading...</div>;

  const inputs = rawInputs.map(({ name, type, placeholder }) => ({ name, type, placeholder }));

  return (
    <div className="m-auto relative">
      <GoogleMap
        mapContainerClassName="rounded-2xl xl:w-220 mddd:w-210 xl:h-198 lg:w-155 lg:h-150 lg:max-xl:w-175 md:w-140 md:h-130 sm:w-150 sm:h-99 xxss:w-[90%] xxss:h-85 max-xxss:w-[90%]  max-xxss:h-85"
        center={center}
        zoom={17}
        options={{ styles: mapStyles, disableDefaultUI: true }}
      >
        <Marker
          position={center}
          icon={{
            url: MapIcon,
            scaledSize: new window.google.maps.Size(50, 50),
          }}
        />
      </GoogleMap>

      <div className={style1}>
        <h2 className="text-white xl:text-4xl lg:text-3xl md:text-2xl xxss:text-xl max-xxss:text-xl font-semibold mt-19 ml-22 lg:mt-12 lg:ml-13 sm:mt-6 sm:ml-6 xxss:mt-6 xxss:ml-6 max-xxss:mt-6 max-xxss:ml-4">Leave Your Message</h2>
        <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-11 xl:w-160 lg:w-100 lg:max-xl:w-138 sm:w-110 xxss:w-63 max-xxs:w-60 xxs:max-sm:w-98 max-sm:w-110 max-xxss:w-60 mddd:w-125 md:w-130 ml-22 lg:ml-13 xxss:ml-6 xxss:mt-6 max-xxss:mt-6 max-xxss:ml-4">
          {inputs.map((field) => (
            <Input
              key={field.name}
              register={register}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              errors={errors}
            />
          ))}

          <Button disabled={!isValid || isSubmitting}>
            {isSubmitting ? "սպասեք․․․" : "Submit"}
          </Button>
        </form>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h3 className="text-xl font-semibold text-[#138CA1]">ուղարկված է ✅</h3>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 px-6 py-2 bg-[#138CA1] text-white rounded"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
