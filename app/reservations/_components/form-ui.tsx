export const inputClass = `
  mt-2 w-full border-b border-[#f0e8da]/25 bg-transparent px-0 py-3
  text-base text-[#f0e8da] outline-none [color-scheme:dark]
  placeholder:text-[#f0e8da]/30
  transition-colors duration-300 focus:border-[#c17a3d]
  sm:text-sm
`;

export const labelClass =
  "text-[11px] font-medium uppercase tracking-[0.18em] text-[#f0e8da]/60";

export function Field({
  id,
  label,
  required,
  ...props
}: {
  id: string;
  label: string;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && " *"}
      </label>
      <input
        id={id}
        name={id}
        required={required}
        className={inputClass}
        {...props}
      />
    </div>
  );
}