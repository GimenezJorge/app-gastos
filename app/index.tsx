import { StyleSheet, View } from "react-native";
import ToastApp from "../components/toast-vfiori/toast";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ToastApp />
    </View>
  );
}

// Estilos mínimos para centrar el toast
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111",
    padding: 20,
  },
});
