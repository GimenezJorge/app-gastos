import CustomButton from "@/components/CustomButton/CustomButton";
import Slider from "@/components/Slider/Slider";
import { ToastProvider } from "@/context";
import { View } from "react-native";
import { styles } from "./styles";
import CustomInput from "../components/Input/CustomInput";
import React, { useState } from "react";
import { InputIcon } from "@/constants/icons";

export default function App() {
  const [inputText, setInputText] = useState("");

  return (
    <ToastProvider>
      <View style={styles.container}>
        <CustomButton title={"text"} />
        <Slider label="My Slider" />
        <CustomInput
          label="correo electronico"
          placeholder="Escribe algo"
          value={inputText}
          onChangeText={setInputText}
          icon={InputIcon.Email}
        />
      </View>
    </ToastProvider>
  );
}
