import { Label, Textarea } from "flowbite-react";
import { useTranslation } from "react-i18next";

interface TextareaFieldProps {
  id: string;
  labelKey: string; 
  register: any;
  required?: boolean;
  rows?: number;
  error?: any;
  errorKey?: string; 
}

export const TextareaField = ({
  id,
  labelKey,
  register,
  required = false,
  rows = 3,
  error,
  errorKey = "required",
}: TextareaFieldProps) => {
  const { t } = useTranslation("common");

  return (
    <div>
      <Label htmlFor={id} value={t(labelKey)} />
      <Textarea
        id={id}
        {...register(id, { required })}
        rows={rows}
        color={error ? "failure" : undefined}
      />
      {error && (
        <p className="text-sm text-red-600 mt-1">
          {t(errorKey)}
        </p>
      )}
    </div>
  );
};