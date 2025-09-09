import React, { useMemo, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Modal, Button, Label, TextInput, Badge } from "flowbite-react";
import { HexColorPicker, HexColorInput } from "react-colorful";

type Props = {
  id: string;
  label: string;
  defaultColor?: string;
  disabled?: boolean;
  className?: string;
  error?: any;
};

export function ColorPickerField({
  id,
  label,
  defaultColor = "#16a34a",
  disabled,
  className,
  error,
}: Props) {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);

  const textColorFor = (hex: string) => {
    const c = hex.replace("#", "");
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 128 ? "#111827" : "#ffffff";
  };

  const eyeDropperAvailable = typeof (window as any).EyeDropper !== "undefined";

  return (
    <Controller
      control={control}
      name={id}
      defaultValue={defaultColor}
      render={({ field: { value, onChange } }) => {
        const swatchText = useMemo(() => textColorFor(value || defaultColor), [value]);
        return (
          <div className={className}>
            <Label htmlFor={`${id}-hex`}>{label}</Label>

            <div className="mt-1 flex items-center gap-3">
              <button
                type="button"
                aria-label="color-preview"
                onClick={() => setOpen(true)}
                disabled={disabled}
                className="h-9 w-9 rounded-full border border-gray-300 dark:border-gray-600 shadow-sm"
                style={{ backgroundColor: value || defaultColor }}
              />
              <TextInput
                id={`${id}-hex`}
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                placeholder="#000000"
                disabled={disabled}
                color={error ? "failure" : undefined}
                className="w-40 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
              />
              <Button color="light" onClick={() => setOpen(true)} disabled={disabled}>
                {eyeDropperAvailable ? "Elegir / Gotero" : "Elegir"}
              </Button>
            </div>

            {error && (
              <p className="mt-1 text-xs text-red-600">
                {String(error.message || "Color inválido")}
              </p>
            )}

            <Modal show={open} size="md" onClose={() => setOpen(false)}>
              <Modal.Header>{label}</Modal.Header>
              <Modal.Body>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="h-10 w-10 rounded-full border border-gray-300 dark:border-gray-600"
                      style={{ backgroundColor: value || defaultColor }}
                    />
                    <Badge
                      style={{
                        backgroundColor: value || defaultColor,
                        color: swatchText,
                      }}
                      className="px-3 py-1"
                    >
                      {value?.toUpperCase()}
                    </Badge>
                    {eyeDropperAvailable && (
                      <Button
                        color="light"
                        onClick={async () => {
                          // @ts-ignore
                          const ed = new window.EyeDropper();
                          const res = await ed.open();
                          onChange(res.sRGBHex);
                        }}
                      >
                        Usar gotero
                      </Button>
                    )}
                  </div>

                  <HexColorPicker color={value || defaultColor} onChange={onChange} />

                  <div className="flex items-center gap-2">
                    <Label htmlFor={`${id}-inline`}>Hex</Label>
                    <HexColorInput
                      id={`${id}-inline`}
                      color={value || defaultColor}
                      onChange={onChange}
                      prefixed
                      className="block w-36 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 p-2 text-sm"
                    />
                  </div>
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button onClick={() => setOpen(false)}>Aceptar</Button>
                <Button color="light" onClick={() => setOpen(false)}>
                  Cancelar
                </Button>
              </Modal.Footer>
            </Modal>
          </div>
        );
      }}
    />
  );
}