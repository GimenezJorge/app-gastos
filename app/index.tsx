import React, { useState } from "react";
import { View } from "react-native";

import CustomButton from "@/components/CustomButton/CustomButton";
import Header from "@/components/Header/Header";
import CustomInput from "@/components/Input/CustomInput";
import Slider from "@/components/Slider/Slider";
import Button from "@/components/Button/Button";

import { ToastProvider } from "@/context";
import { BtnVariant, IStatus } from "@/constants/enums";
import { InputIcon } from "@/constants/icons";

import { styles } from "./styles";
import { BtnVariant } from "@/constants/enums"; // tu enum de variantes

export default function App() {
  const [loginLoading, setLoginLoading] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);
  const [loginDisabled, setLoginDisabled] = useState(false);
  const [signupDisabled, setSignupDisabled] = useState(false);
  const [inputText, setInputText] = useState("");
  const [status, setStatus] = useState<IStatus | undefined>(undefined);

  const simulateLoading = (
    setLoading: React.Dispatch<React.SetStateAction<boolean>>,
    setDisabled: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDisabled(true);
    }, 1000);
  };

  const resetButtons = () => {
    setLoginDisabled(false);
    setSignupDisabled(false);
  };

  return (
    <ToastProvider>
      <View style={styles.container}>
        <Header
          title="TITULO"
          onBackPress={() => console.log("Volver")}
          onNextPress={() => console.log("Siguiente")}
        />
        {/* 🔹 Lo que ya estaba antes */}
        <CustomButton title={"text"} />
        
        <Slider label="My Slider" />

        {/* 🔹 Botón Login */}
        <Button
          title="Login"
          variant={BtnVariant.PRIMARY}
          onPress={() => simulateLoading(setLoginLoading, setLoginDisabled)}
          isLoading={loginLoading}
          disabled={loginDisabled}
        />

        {/* 🔹 Botón Sign Up */}
        <Button
          title="Sign Up"
          variant={BtnVariant.SECONDARY}
          onPress={() => simulateLoading(setSignupLoading, setSignupDisabled)}
          isLoading={signupLoading}
          disabled={signupDisabled}
        />

        {/*  Botón Reset */}
        <Button title="Reset" variant={BtnVariant.SECONDARY} onPress={resetButtons} />

        {/* input correo*/}
        <CustomInput
          label="correo electronico"
          placeholder="Escribe algo"
          value={inputText}
          onChangeText={setInputText}
          icon={InputIcon.Email}
          validationStatus={status}
          errorMessage={status === IStatus.error ? "Correo inválido" : ""}
        />
        <Button title="✅ Éxito" onPress={() => setStatus(IStatus.success)} />
        <Button title="❌ Error" onPress={() => setStatus(IStatus.error)} />
        <Button title="⚠️ Advertencia" onPress={() => setStatus(IStatus.warning)} />
      </View>
    </ToastProvider>
  );
}
