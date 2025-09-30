import { StyleSheet } from "react-native";
import { themes } from "../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: themes.background.primary,
    padding: 20,

    color: "white",
  },
});
