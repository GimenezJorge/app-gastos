// components/CustomButton.tsx

import React from "react";
import { TouchableOpacity, Text, ViewStyle, TextStyle } from "react-native";

import { IStatus } from "../../constants/enums";
import { useToast } from "../../context";

import { styles } from "./styles";

interface CustomButtonProps {
  title: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  style,
  textStyle,
  disabled = false,
}) => {
  const { showToast } = useToast();
  return (
    <TouchableOpacity
      onPress={() => showToast(IStatus.success, "Success")}
      style={[styles.button, style, disabled && styles.disabled]}
      activeOpacity={0.7}
      disabled={disabled}
    >
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;
