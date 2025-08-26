import { StyleSheet, View } from "react-native";
import { ToastProvider } from "@/context";
import CustomButton from "@/components/CustomButton/CustomButton";

//hola
export default function App() {
  return (
    <ToastProvider children>
       <View style={styles.container}>
         <CustomButton title={"text"}/>
      </View>
    </ToastProvider>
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
