export default function Button({ children, disabled, ...props }) {
  return (
    <button
      disabled={disabled}
      className={`xl:w-44 xl:h-14 lg:w-39 lg:h-12 xxss:w-28 xxss:h-10 max-xxss:w-28 max-xxss:h-10 py-3 md:py-2 sm:py-1
         rounded-md font-semibold xl:mt-23 xl:ml-117 lg:mt-6 lg:ml-62 sm:mt-6 sm:ml-60 xxss:mt-6 xxss:ml-32 max-xxss:mt-6 max-xxss:ml-32 ${disabled
          ? "bg-gray-400 text-gray-200 cursor-not-allowed"
          : "bg-white text-[#138CA1]"
        }`}
      {...props}
    >
      {children}
    </button>
  );
}
