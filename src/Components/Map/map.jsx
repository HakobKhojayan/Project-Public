import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import MapIcon from "../../assets/map.svg";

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
    <div className="m-auto relative w-[1440px]">
      <div className="w-[879px] h-[791px]">
        <GoogleMap
          mapContainerClassName="w-[871px] h-[798px]"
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
      </div>

      <div className="absolute right-0 m-auto bottom-18 bg-[#138CA1] rounded-lg w-[755px] h-[616px] shadow-xl">
        <h2 className="text-white text-3xl font-semibold mt-19 ml-22">Leave Your Message</h2>

        <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-5 w-[600px] h-[350px]">
          <div className="ml-22">
            <input
              type="tel"
              className="w-full border-b border-white bg-transparent p-2 mt-12 text-white placeholder-white focus:outline-none"
              placeholder="Phone"
              {...register("phone", {
                required: "լռացրեք դաշտը",
                pattern: { value: /^[0-9]+$/, message: "միայն թվեր" },
              })}
            />
            {errors.phone && <p className="text-red-200 text-sm">{errors.phone.message}</p>}

            <input
              className="w-full border-b border-white bg-transparent p-2 mt-8 text-white placeholder-white focus:outline-none"
              placeholder="E-mail"
              type="email"
              {...register("reply_to", { required: "լռացրեք դաշտը" })}
            />
            {errors.reply_to && <p className="text-red-200 text-sm">{errors.reply_to.message}</p>}

            <input
              className="w-full border-b border-white bg-transparent p-2 mt-8 text-white placeholder-white focus:outline-none"
              placeholder="Message"
              {...register("message", {
                required: "լռացրեք դաշտը",
                validate: (value) => {
                  const words = value.trim().split(/\s+/);
                  return words.length <= 30 || "30 նիշից ոչ ավել";
                },
              })}
            />
            {errors.message && <p className="text-red-200 text-sm">{errors.message.message}</p>}
            <button
              disabled={!isValid || isSubmitting}
              className={`w-[175px] h-[54px] py-3 rounded font-semibold mt-23 ml-85 ${!isValid || isSubmitting
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : "bg-white text-[#138CA1]"
                }`}
            >
              {isSubmitting ? "սպասեք․․․" : "Submit"}
            </button>
          </div>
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
