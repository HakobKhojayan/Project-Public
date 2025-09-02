import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import MapIcon from "../../assets/map.svg";
import Input from "../input/input";
import Button from "../button/button";
import { inputs } from "../../datas/datas";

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
  } = useForm({ mode: "onChange" });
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

  return (
    <div className="m-auto relative">
      <GoogleMap
        mapContainerClassName="rounded-2xl xl:w-220 xl:h-198 lg:w-155 lg:h-150 md:w-130 md:h-130 sm:w-108 sm:h-99 xxss:w-80 xxss:h-85 max-xxss:w-80 max-xxss:h-85"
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

      <div className="absolute right-0 m-auto bottom-18 lg:bottom-14 xxss:bottom-70 max-xxss:bottom-70 md:top-20 bg-[#138CA1] rounded-l-2xl xl:w-189 xl:h-154 lg:w-130 lg:h-120 md:w-101 md:h-116 sm:w-101 xxss:w-75 xxss:h-116 max-xxss:w-75 max-xxss:h-116 shadow-xl">
        <h2 className="text-white xl:text-4xl lg:text-3xl md:text-2xl xxss:text-xl max-xxss:text-xl font-semibold mt-19 ml-22 lg:mt-12 lg:ml-13 sm:mt-6 sm:ml-6 xxss:mt-6 xxss:ml-6 max-xxss:mt-6 max-xxss:ml-4">Leave Your Message</h2>
        <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-11 xl:w-160 lg:w-100 sm:w-90 xxss:w-60 max-xxss:w-60 md:w-88 ml-22 lg:ml-13 xxss:ml-6 xxss:mt-6 max-xxss:mt-6 max-xxss:ml-4">
          {inputs.map((field) => (
            <Input
              key={field.name}
              register={register}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              rules={field.rules}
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
