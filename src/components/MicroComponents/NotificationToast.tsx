import { Toast } from "flowbite-react";
import { useState } from "react";
import { HiCheckCircle } from "react-icons/hi";

const NotificationToast = () => {
    const [visible, setVisible] = useState(true);
    console.log("NotificationToast -> visible", visible);
    return (
      visible && (
        <Toast>
          <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-500">
            <HiCheckCircle/>
          </div>
          <div className="ml-3 text-sm font-normal">Nueva solicitud de llamada recibida.</div>
          <button
            onClick={() => setVisible(false)}
            className="ml-auto -mx-1.5 -my-1.5 bg-white text-gray-400 hover:text-gray-900 rounded-lg p-1.5"
          >
            ❌
          </button>
        </Toast>
      )
    );
  };

export default NotificationToast;