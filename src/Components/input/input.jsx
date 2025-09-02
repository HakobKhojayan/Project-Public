export default function Input({ register, name, type = "text", placeholder, errors, rules, ...props }) {
  return (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name, rules)}
        className="w-full border-b border-white bg-transparent p-2 xxss:p-0 mt-8 text-white placeholder-white focus:outline-none"
        {...props}
      />
      {errors[name] && <p className="text-red-200 text-sm">{errors[name].message}</p>}
    </div>
  );
}
