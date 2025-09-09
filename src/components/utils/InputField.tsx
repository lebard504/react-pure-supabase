import { FieldError, UseFormRegister } from "react-hook-form";
import { Label, TextInput } from "flowbite-react";
import { useTranslation } from "react-i18next";

type Props = {
  id: string;
  label?: string;
  placeholder?: string;
  register: UseFormRegister<any>;
  required?: boolean | string;
  type?: string;
  error?: FieldError;
  tNamespace?: string;
  labelKey?: string;
  placeholderKey?: string;
  requiredKey?: string;
  className?: string;
  inputClassName?: string;
  step?: string | number;
  min?: string | number;
  max?: string | number;
};

export const InputField = ({
  id,
  label,
  placeholder,
  register,
  required,
  type = "text",
  error,
  tNamespace = "common",
  labelKey,
  placeholderKey,
  requiredKey = "required",
  className,
  inputClassName,
  step,
  min,
  max,
}: Props) => {
  const { t } = useTranslation(tNamespace);

  const finalLabel = labelKey ? t(labelKey) : label;
  const finalPlaceholder = placeholderKey
    ? t(placeholderKey, { defaultValue: finalLabel })
    : placeholder;

  const requiredRule =
    required === true
      ? { required: t(requiredKey) as string }
      : typeof required === "string"
      ? { required }
      : {};

  if (type === "number") {
    return (
      <div className={["space-y-1", className].filter(Boolean).join(" ")}>
        {finalLabel && <Label htmlFor={id}>{finalLabel}</Label>}
        <input
          id={id}
          type="number"
          placeholder={finalPlaceholder}
          {...register(id as any, requiredRule)}
          step={step ?? "0.01"}
          min={min as any}
          max={max as any}
          className={[
            "block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900",
            "focus:border-cyan-500 focus:ring-cyan-500",
            "dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white",
            "appearance-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
            inputClassName ?? "",
          ].join(" ")}
        />
        {error && <p className="text-sm text-red-600 mt-1">{error.message}</p>}
      </div>
    );
  }

  return (
    <div className={["space-y-1", className].filter(Boolean).join(" ")}>
      {finalLabel && <Label htmlFor={id}>{finalLabel}</Label>}
      <TextInput
        id={id}
        type={type}
        placeholder={finalPlaceholder}
        {...register(id as any, requiredRule)}
        color={error ? "failure" : undefined}
        helperText={error?.message}
        className={[
          "w-full",
          "bg-white dark:bg-gray-800",
          "border border-gray-300 dark:border-gray-600",
          "text-charcoal dark:text-gray-200",
          inputClassName ?? "",
        ].join(" ")}
      />
    </div>
  );
};