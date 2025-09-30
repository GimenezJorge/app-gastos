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
  },
  background: {
    primary: "#111111",
    secondary: "#1e1e1e",
  },
  button: {
    primary: "#007AFF",
    disabled: "#666666",
  },
  slider: {
    on: "#ff6a00",
    off: "#FFA500",
    circleOn: "#ff6a00",
    circleOff: "#ffffff",
    label: "#ffffff",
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
};

export const screenHeight = Dimensions.get("window").height;
