import { IStatus } from "./enums";

export interface NotifProps {
  status: IStatus;
  text: string;
  isVisible: boolean;
}
export interface ToastContextType {
  text: string;
  status:IStatus;
  showToast: (status: IStatus, text: string) => void;
}