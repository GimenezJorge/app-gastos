// constants/icons.tsx

import React from "react";
import { FontAwesome, MaterialIcons, Ionicons } from "@expo/vector-icons";
import { themes } from "./theme";

// === 1. Define un enum semántico como IStatus ===
export enum InputIcon {
  Email = "email",
  Password = "password",
  User = "user",
  Phone = "phone",
  Success = "success",
  Error = "error",
  Warning = "warning",
}

// === 2. Mapea cada tipo al ícono visual correspondiente ===
interface IconMapper {
  name: string;
  component: React.ComponentType<any>;
  color?: string;
}

const iconMap: Record<InputIcon, IconMapper> = {
  [InputIcon.Email]: {
    name: "email",
    component: MaterialIcons,
    color: themes.icon.color,
  },
  [InputIcon.Password]: {
    name: "lock-closed",
    component: Ionicons,
    color: themes.icon.color,
  },
  [InputIcon.User]: {
    name: "user",
    component: FontAwesome,
    color: themes.icon.color,
  },
  [InputIcon.Phone]: {
    name: "phone",
    component: MaterialIcons,
    color: themes.icon.color,
  },
  [InputIcon.Success]: {
    name: "checkmark-circle",
    component: Ionicons,
    color: themes.validation.successColor,
  },
  [InputIcon.Error]: {
    name: "cancel",
    component: MaterialIcons,
    color: themes.validation.errorColor,
  },
  [InputIcon.Warning]: {
    name: "warning",
    component: MaterialIcons,
    color: themes.validation.warningColor,
  },
};

// === 3. Función para renderizar el ícono desde el enum ===
export const renderInputIcon = (type: InputIcon, size: number = 20, color?: string) => {
  const { name, component: Icon, color: defaultColor } = iconMap[type];
  return <Icon name={name} size={size} color={color || defaultColor} />;
};
