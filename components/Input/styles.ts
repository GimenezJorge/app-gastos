// components/Input/styles.ts

import { StyleSheet } from "react-native";
import { themes } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    width: "50%",
    marginVertical: 15,
  },
  label: {
    fontSize: 16,
    color: themes.label.color || "#fff",
    marginBottom: 8,
    fontWeight: "bold",
    paddingLeft: 6,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: themes.input.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: themes.input.borderColor || "#ccc",
    shadowColor: themes.input.shadowColor || "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
    overflow: "hidden",
  },
  iconContainer: {
    // ← Fondo naranja
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: "center",
    alignItems: "center",
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  input: {
    flex: 1, // ← Ocupa todo el espacio restante
    paddingVertical: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    color: themes.input.text || "#333",
    backgroundColor: "transparent", // ← Sin fondo, hereda del contenedor
    borderWidth: 0, // ← Sin borde propio
    borderRadius: 0, // ← Sin redondeo propio
  },
});
