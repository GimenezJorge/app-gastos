// components/Input/CustomInput.tsx

import React from "react";
import { TextInput, View, Text } from "react-native";
import { renderInputIcon, InputIcon } from "@/constants/icons";
import { CustomInputProps } from "@/constants/interfaces";
import { styles } from "./styles";
import { IStatus } from "@/constants/enums";

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  style,
  inputStyle,
  icon,
  placeholderTextColor = "#ffffff80",
  secureTextEntry = false,
  keyboardType = "default",
  validationStatus,
  errorMessage,
}) => {
  // Mensaje según el estado del enum

  return (
    <View style={[styles.container, style]}>
      {/* Etiqueta */}
      <Text style={styles.label}>{label}</Text>

      {/* Contenedor del input (icono izq + input + ícono der) */}
      <View style={styles.inputWrapper}>
        {/* Ícono izquierdo */}
        {icon && <View style={styles.iconContainer}>{renderInputIcon(icon)}</View>}

        {/* Input */}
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

        {/* Ícono de validación a la derecha */}
        {validationStatus && (
          <View style={styles.validationIconContainer}>
            {validationStatus === IStatus.success ? (
              <Text style={styles.successIcon}>{renderInputIcon(InputIcon.Success, 20)}</Text>
            ) : validationStatus === IStatus.warning ? (
              <Text style={styles.warningIcon}>{renderInputIcon(InputIcon.Warning, 20)}</Text>
            ) : (
              <Text style={styles.errorIcon}>{renderInputIcon(InputIcon.Error, 20)}</Text>
            )}
          </View>
        )}
      </View>

      {/*  Mensaje debajo del input (fuera del inputWrapper) */}
      <View style={{ height: 20 }}>
        {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}
      </View>
    </View>
  );
};

export default CustomInput;
