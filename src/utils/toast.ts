import toast from "react-hot-toast";

const options = {
  position: "bottom-right",
  duration: 5000,
} as object;

export function successToast(title: string) {
  toast.success(title, options);
}

export function errorToast(title: string) {
  toast.error(title, options);
}
