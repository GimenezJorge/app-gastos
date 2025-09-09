import CustomButton from "@/components/CustomButton/CustomButton";
import Slider from "@/components/Slider/Slider";
import { ToastProvider } from "@/context";
import { View } from "react-native";
import { styles } from "./styles";

export default function App() {
  return (
    <ToastProvider>
      <View style={styles.container}>
        <CustomButton title={"text"} />
        <Slider label="My Slider" />
      </View>
    </ToastProvider>
  );
}
