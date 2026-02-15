import { toast } from "react-hot-toast";

export const showSuccess = (message = "Success") => {
  toast.success(message);
};

export const showError = (message = "Something went wrong") => {
  toast.error(message);
};

export const showLoading = (message = "Loading...") => {
  return toast.loading(message);
};

export const dismissToast = (toastId) => {
  toast.dismiss(toastId);
};
