// SelectField.tsx
import { FieldError, UseFormRegister } from "react-hook-form";

type Props = {
  id: string;
  label: string;
  register: UseFormRegister<any>;
  options: Record<string, string>;
  required?: boolean | string;
  error?: FieldError;
  className?: string;
  disabled?: boolean;
  placeholderOption?: string;
};

export function SelectField({
  id,
  label,
  register,
  options,
  required,
  error,
  className,
  disabled,
  placeholderOption,
}: Props) {
  const validation =
    required ? { required: typeof required === "string" ? required : true } : undefined;

  const base =
    "block w-full rounded-lg border p-2.5 text-sm " +
    "bg-gray-50 text-gray-900 border-gray-300 " +
    "focus:border-cyan-500 focus:ring-cyan-500 " +
    "dark:bg-gray-700 dark:text-white dark:border-gray-600 " +
    "disabled:opacity-60 disabled:cursor-not-allowed";

  const errorCls = error
    ? " border-red-500 focus:border-red-500 focus:ring-red-500"
    : "";

  return (
    <div className={["space-y-1", className].join(" ")}>
      <label htmlFor={id} className="text-sm font-medium text-gray-900 dark:text-white">
        {label}
      </label>

      <div className="flex w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-charcoal dark:text-gray-200 rounded-lg">
        <div className="relative w-full">
          <select
            id={id}
            {...register(id, validation)}
            disabled={disabled}
            className="block w-full border-0 bg-transparent text-sm text-gray-900 dark:text-white p-2.5 focus:ring-cyan-500 focus:border-cyan-500 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg"
          >
            {Object.entries(options).map(([value, labelText]) => (
              <option key={value} value={value}>{labelText}</option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p className="mt-1 text-xs text-red-600">
          {error.message?.toString()}
        </p>
      )}
    </div>
  );
}