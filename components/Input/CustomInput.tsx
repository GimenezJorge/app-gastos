// components/Input/CustomInput.tsx

import React from "react";
import { TextInput, View, Text, ViewStyle, TextStyle } from "react-native";

import { styles } from "./styles";
import { InputIcon, renderInputIcon } from "@/constants/icons";

interface CustomInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  icon?: InputIcon;
  placeholderTextColor?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  style,
  inputStyle,
  icon,
  placeholderTextColor = "#ffffffff",
  secureTextEntry = false,
  keyboardType = "default",
}) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputWrapper}>
        {/* Ícono a la izquierda, fuera del input */}
        {icon && <View style={styles.iconContainer}>{renderInputIcon(icon)}</View>}

        {/* Input blanco, ocupa el resto del espacio */}
        <TextInput
          style={[styles.input, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
      </View>
    </View>
  );
};

export default CustomInput;
