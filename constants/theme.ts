import { Dimensions } from "react-native";

export const themes = {
  toast: {
    error: "red",
    warning: "yellow",
    success: "green",
  },
  text: {
    primary: "#ffffff",
    secondary: "#f5f5f5",
    disabled: "#e0e0e0", // agregado
  },
  background: {
    primary: "#111111",
    secondary: "#1e1e1e",
  },
  button: {
    primary: "#EA8512",
    disabled: "#ea85127a",
    secondaryBorder: "#EA8512", // agregado para los secundarios
  },
  slider: {
    on: "#ff6a00",
    off: "#FFA500",
    circleOn: "#ffffff",
    circleOff: "#ffffff",
    label: "#ffffff",
  },
header: {
  backgroundColor: "#D9D9D9", 
  text: "#111111",            
  icon: "#111111",            
  buttonBg: "#FFFFFF",     
},
  input: {
    background: "#d69e0d",
    text: "#000000ff",
    placeholder: "#cfa960",
    borderColor: "#ccc",
    shadowColor: "#000",
  },
  icon: {
    color: "#ffffffff",
  },
  label: {
    color: "#d69e0d",
  },
  validation: {
    errorColor: "#D32F2F",
    successColor: "#388E3C",
    warningColor: "#ffc760ff",
  },
};

export const screenHeight = Dimensions.get("window").height;
