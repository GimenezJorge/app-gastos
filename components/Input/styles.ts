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
    overflow: "hidden", // Evita que íconos salgan del borde redondeado
  },
  iconContainer: {
    // Ícono izquierdo (ej: mail, lock) → fondo naranja
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: "center",
    alignItems: "center",
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    backgroundColor: "#FF7A00", // Naranja por defecto
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    color: themes.input.text || "#333",
    backgroundColor: "transparent",
    borderWidth: 0,
    borderRadius: 0,
  },
  validationIconContainer: {
    // Ícono derecho (✓ o ✗)
    position: "absolute",
    right: 12,
    justifyContent: "center",
    alignItems: "center",
    // No necesita fondo, solo el ícono encima del input
  },
  errorIcon: {
    color: themes.validation?.errorColor || "red",
    fontSize: 18,
    fontWeight: "bold",
  },
  successIcon: {
    color: themes.validation?.successColor || "green",
    fontSize: 18,
    fontWeight: "bold",
  },
  warningIcon: {
    color: themes.toast.warning || "yellow",
    fontSize: 18,
    fontWeight: "bold",
  },
  errorMessage: {
    marginTop: 6,
    marginLeft: 6,
    fontSize: 12,
    color: themes.validation?.errorColor || "red",
  },
  warningMessage: {
    marginTop: 6,
    marginLeft: 6,
    fontSize: 12,
    color: themes.validation?.warningColor || "yellow",
  },
  successMessage: {
    marginTop: 6,
    marginLeft: 6,
    fontSize: 12,
    color: themes.validation?.successColor || "green",
  },
});
