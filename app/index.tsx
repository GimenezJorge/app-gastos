import { View } from "react-native";
import { ToastProvider } from "@/context";
import CustomButton from "../components/CustomButton/CustomButton";
import { styles } from "./appStyles";

export default function App() {
  return (
    <ToastProvider>
      <View style={styles.container}>
        <CustomButton title={"text"} />
      </View>
    </ToastProvider>
  );
}
