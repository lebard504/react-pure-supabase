import { Label, TextInput } from "flowbite-react";

export const ReadOnlyField = ({
  id,
  label,
  value,
}: {
  id: string;
  label: string;
  value: string;
}) => (
  <div>
    <Label htmlFor={id} value={label} />
    <TextInput
      id={id}
      value={value}
      readOnly
      disabled
      shadow
      color="gray"
      className="bg-gray-100 cursor-not-allowed"
    />
  </div>
);