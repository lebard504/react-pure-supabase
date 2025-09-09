import React from "react";
import { Tooltip } from "flowbite-react";
import { HiRefresh } from "react-icons/hi";

interface EtaDisplayProps {
  data: {
    baseEta?: string | null;
    baseEtaTime?: number | null;
    etaTime?: string;
    etaTimeUnix?: number;
  };
}

export const EtaDisplay: React.FC<EtaDisplayProps> = ({ data }) => {
  const displayedEtaTime = data.baseEta;

  const isRecalculated = (data.baseEtaTime ?? data.baseEtaTime ?? 0) < (data.etaTimeUnix ?? 0);

  return (
    <div className="flex items-center space-x-2">
      {displayedEtaTime && (
        <span className="font-bold text-gray-700">ETA: {displayedEtaTime}</span>
      )}
      {isRecalculated && data.etaTime && (
        <Tooltip content={`Nuevo ETA: ${data.etaTime}`} placement="top">
          <HiRefresh className="text-yellow-500 cursor-pointer animate-spin-once" />
        </Tooltip>
      )}
    </div>
  );
};