import Swal from "sweetalert2";

export const setErrorToastMessage = (message: string) => {
    Swal.fire({
      title: "Error",
      text: message,
      icon: "error",
    });
  };