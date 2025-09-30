import React from "react";
import { TouchableOpacity, Text, ActivityIndicator } from "react-native";
import { ButtonProps } from "../../constants/interfaces";
import { BtnVariant } from "../../constants/enums";
import { styles as buttonStyles } from "./styles";
import { themes } from "../../constants/theme";

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = BtnVariant.PRIMARY,
  disabled = false,
  isLoading = false,
}) => {
  const containerStyles = [
    buttonStyles.base,
    variant === BtnVariant.PRIMARY ? buttonStyles.primary : buttonStyles.secondary,
    disabled &&
      (variant === BtnVariant.PRIMARY
        ? buttonStyles.primaryDisabled
        : buttonStyles.secondaryDisabled),
  ];

  const textStyles = [
    buttonStyles.text,
    variant === BtnVariant.SECONDARY && buttonStyles.textSecondary,
    disabled &&
      (variant === BtnVariant.PRIMARY
        ? buttonStyles.textPrimaryDisabled
        : buttonStyles.textSecondaryDisabled),
  ];

  return (
    <TouchableOpacity
      style={containerStyles}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator
          color={variant === BtnVariant.PRIMARY ? themes.text.primary : themes.button.primary}
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;
