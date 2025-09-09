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
  Slider: {
    on: "#ff6a00",
    off: "#FFA500",
    circleOn: "#ff6a00",
    circleOff: "#ffffff",
    label: "#ffffff",
  },
};

export const screenHeight = Dimensions.get("window").height;
