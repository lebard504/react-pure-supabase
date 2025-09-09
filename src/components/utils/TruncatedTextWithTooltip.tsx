import React from "react";
import { Tooltip } from "flowbite-react";

interface Props {
  text: string;
  text2?: string;
  maxLength?: number;
  allowTooltip?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLParagraphElement>) => void;
}

const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
};

export const TruncatedTextWithTooltip: React.FC<Props> = ({
  text,
  text2 = "",
  maxLength = 25,
  allowTooltip = false,
  className = "truncate text-sm leading-snug text-gray-800",
  onClick = () => {},
}) => {
  const isTruncated = text.length > maxLength;
  const displayedText = truncateText(text, maxLength);
  const tooltipText = `${text}${text2 ? ` / ${text2}` : ""}`;

  const content = (
    <p className={className} onClick={onClick}>
      {displayedText}
    </p>
  );

  return isTruncated || allowTooltip ? (
    <Tooltip
      content={tooltipText}
      placement="top"
    >
      {content}
    </Tooltip>
  ) : (
    content
  );
};