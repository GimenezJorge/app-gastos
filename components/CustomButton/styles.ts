import { StyleSheet } from "react-native";
import { themes } from "../../constants/theme";

export const styles = StyleSheet.create({
  button: {
    backgroundColor: themes.button.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    margin: 20,
  },
  text: {
    color: themes.text.primary,
    fontSize: 16,
    fontWeight: "600",
  },
  disabled: {
    backgroundColor: themes.button.disabled,
  },
});
