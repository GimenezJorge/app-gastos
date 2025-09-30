import { StyleSheet } from "react-native";
import { themes } from "../../constants/theme";

export const styles = StyleSheet.create({
base: {
    width: "100%",
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
    marginVertical: 6,
},
primary: {
    backgroundColor: themes.button.primary,
},
primaryDisabled: {
    backgroundColor: themes.button.disabled,
},
secondary: {
    borderWidth: 1,
    borderColor: themes.button.secondaryBorder,
    backgroundColor: "transparent",
},
secondaryDisabled: {
    borderColor: themes.button.disabled,
},
text: {
    fontSize: 16,
    fontWeight: "600",
    color: themes.text.primary,
},
textSecondary: {
    color: themes.button.primary,
},
textPrimaryDisabled: {
    color: themes.text.disabled,
},
textSecondaryDisabled: {
    color: themes.button.disabled,
},
});
