import { IStatus, BtnVariant } from "./enums";
import { InputIcon } from "@/constants/icons";
import { ViewStyle, TextStyle } from "react-native";

export interface NotifProps {
  status: IStatus;
  text: string;
  isVisible: boolean;
}
export interface ToastContextType {
  text: string;
  status: IStatus;
  showToast: (status: IStatus, text: string) => void;
}
export interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: BtnVariant;
  disabled?: boolean;
  isLoading?: boolean;
}

export interface CustomInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  icon?: InputIcon;
  placeholderTextColor?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  validationStatus?: IStatus;
  errorMessage?: string;
}

export interface ValidationStatus {
  isValid: boolean;
  message?: string; // Mensaje opcional (ej: "Correo inválido")
}
