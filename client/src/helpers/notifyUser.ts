import { Bounce, toast, type ToastOptions } from "react-toastify";

const mainOptions = {
  position: "top-right" as const,
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: false,
  draggable: true,
  progress: undefined,
  theme: "light" as const,
  transition: Bounce,
};

export const notifyForSMth = (mess: string) => {
  const options: ToastOptions = {
    type: "success",
    className: "toastifyEditing",
    ...mainOptions,
  };
  toast(mess, options);
};

export const notifyForError = (mess: string) => {
  const options: ToastOptions = {
    type: "error",
    className: "toastifyEditing",
    ...mainOptions,
  };
  toast(mess, options);
};
