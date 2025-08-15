import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

type FormInputProps = {
  label: string;
  type?: string;
  placeholder?: string;
  registration: UseFormRegisterReturn; 
  error?: FieldError;
};

export default function FormInput({
  label,
  type = "text",
  placeholder,
  registration,
  error,
}: FormInputProps) {
  return (
    <div>
      <label className="block mb-1 text-sm font-medium text-gray-300">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        {...registration}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2"
      />
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
}
