import React from "react";
import { Toast } from "flowbite-react";
import { HiCheckCircle, HiX } from "react-icons/hi";

interface ToastContainerProps {
  toasts: { id: number; message: string }[];
  onClose: (id: number) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} className="bg-white shadow-lg border rounded-lg p-3 flex items-center">
          <div className="inline-flex items-center justify-center w-8 h-8 text-blue-500 bg-blue-100 rounded-lg">
            <HiCheckCircle className="w-5 h-5" />
          </div>
          <div className="ml-3 text-sm font-medium">{toast.message}</div>
          <button onClick={() => onClose(toast.id)} className="ml-auto">
            <HiX className="w-5 h-5 text-gray-500 hover:text-gray-700" />
          </button>
        </Toast>
      ))}
    </div>
  );
};

export default ToastContainer;